// Generates plugins/<plugin>/skills from skills/. No dependencies.
//
//   node scripts/build.mjs           writes the generated skills
//   node scripts/build.mjs --check   writes nothing; fails if they are out of date
//
// Marker lines in a source SKILL.md, each alone on its line:
//   <!-- full --> / <!-- core --> / <!-- end -->   text for one plugin only
//   <!-- opt-outs -->                              inserts _shared/opt-outs.md
//   <!-- assistant -->                             inserts _shared/assistant.md
// _shared/footer.md goes at the end of every skill.
//
// Both modes also validate the result: format, known tools, and that Core never
// names a tool or a channel that its server doesn't have.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const read = (...path) => readFileSync(join(root, ...path), "utf8")

const PLUGINS = { full: "sally", core: "sally-core" }
const CORE_FORBIDDEN = /linkedin|whatsapp|unipile|sales navigator/i
const MAX_DESCRIPTION = 1024

const tools = JSON.parse(read("tools.json"))
const known = { full: new Set([...tools.core, ...tools.fullOnly]), core: new Set(tools.core) }
const optOuts = read("skills/_shared/opt-outs.md").trimEnd()
const assistant = read("skills/_shared/assistant.md").trimEnd()
const footer = read("skills/_shared/footer.md")

const errors = []

/** Keeps the text of one variant: render("a\n<!-- core -->\nb\n<!-- end -->\n", "full") → "a\n" + footer */
function render(source, variant) {
    const text = `${source.trimEnd()}\n\n${footer}`
        .replace(/^<!-- (full|core) -->\n([\s\S]*?)(?=^<!-- (?:full|core|end) -->$)/gm, (_, block, body) =>
            block === variant ? body : "",
        )
        .replace(/^<!-- end -->\n/gm, "")
        .replace(/^<!-- opt-outs -->$/gm, () => optOuts)
        .replace(/^<!-- assistant -->$/gm, () => assistant)
    return `${text.trimEnd()}\n`
}

/** Adds to `errors` what is wrong with a generated skill. A marker left in the text is a typo or an unclosed block. */
function validate(text, name, variant) {
    // The description can't have ": ", which breaks the YAML.
    const header = new RegExp(
        `^---\\nname: ${name}\\ndescription: (?!.*: ).{1,${MAX_DESCRIPTION}}\\nmetadata:\\n  version: "\\d+\\.\\d+\\.\\d+"\\n---\\n`,
    )
    const unknownTools = [...new Set(text.match(/\bsally_[a-z_]+/g))].filter((tool) => !known[variant].has(tool))
    const problems = [
        [!header.test(text), "the frontmatter must have name (its folder), description and metadata.version"],
        [unknownTools.length > 0, `not tools of this version: ${unknownTools.join(", ")}`],
        [text.includes("<!--"), "unknown or unclosed marker"],
        [variant === "core" && CORE_FORBIDDEN.test(text), "names a channel that Core excludes"],
    ]
    for (const [failed, message] of problems) {
        if (failed) errors.push(`${PLUGINS[variant]}/${name}: ${message}`)
    }
}

const names = readdirSync(join(root, "skills"), { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && entry.name !== "_shared")
    .map((entry) => entry.name)

const check = process.argv.includes("--check")

for (const [variant, plugin] of Object.entries(PLUGINS)) {
    const target = join(root, "plugins", plugin, "skills")
    const output = names.map((name) => {
        const text = render(read("skills", name, "SKILL.md"), variant)
        validate(text, name, variant)
        return { name, text }
    })

    if (!check) {
        rmSync(target, { recursive: true, force: true })
        for (const { name, text } of output) {
            mkdirSync(join(target, name), { recursive: true })
            writeFileSync(join(target, name, "SKILL.md"), text)
        }
        continue
    }
    for (const { name, text } of output) {
        const path = join(target, name, "SKILL.md")
        if (!existsSync(path) || readFileSync(path, "utf8") !== text) {
            errors.push(`${plugin}/${name}: out of date, run node scripts/build.mjs`)
        }
    }
    for (const extra of existsSync(target) ? readdirSync(target) : []) {
        if (!output.some(({ name }) => name === extra)) errors.push(`${plugin}/${extra}: is not a skill of this plugin`)
    }
}

if (errors.length > 0) {
    console.error(errors.join("\n"))
    process.exit(1)
}
console.log(`${names.length} skills x ${Object.keys(PLUGINS).length} plugins: OK`)
