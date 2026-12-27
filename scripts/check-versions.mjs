// Fails if a generated skill or a plugin changed since <base> and kept its version.
// Without a new plugin version, people who already installed it don't get the change.
//
//   node scripts/check-versions.mjs origin/main
import { execFileSync } from "node:child_process"

const base = process.argv[2]
if (!base) throw new Error("Usage: node scripts/check-versions.mjs <base ref>")

const git = (...args) => execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] })
/** The version in a file at a ref, or null if the file isn't there: ("HEAD", "a/SKILL.md") → "1.0.0" */
function versionAt(ref, path) {
    try {
        return git("show", `${ref}:./${path}`).match(/"?version"?: "([^"]+)"/)?.[1] ?? null
    } catch {
        return null
    }
}

const changed = git("diff", "--name-only", "--relative", `${base}...HEAD`, "--", "plugins").split("\n").filter(Boolean)
const versioned = new Set(
    changed.flatMap((path) => [
        `${path.split("/").slice(0, 2).join("/")}/.claude-plugin/plugin.json`,
        ...(path.endsWith("/SKILL.md") ? [path] : []),
    ]),
)

const stale = [...versioned].filter((path) => {
    const before = versionAt(base, path)
    return before !== null && before === versionAt("HEAD", path)
})
if (stale.length > 0) {
    console.error(`Changed without a new version:\n${stale.join("\n")}`)
    process.exit(1)
}
console.log("Versions OK")
