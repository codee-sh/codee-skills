#!/usr/bin/env node
/**
 * Checks that the Markdown templates inside ```markdown fences keep each paragraph on one line, as the
 * rest of a file does. Prettier leaves the content of a code fence alone, so it cannot catch a broken
 * line there.
 *
 * Usage: node scripts/check-markdown-fences.mjs [--fix]
 *
 * Without `--fix`, lists every broken line and exits with 1. With `--fix`, joins them in place. It reads
 * the Markdown files git tracks, apart from those `.prettierignore` names.
 */
import { execFileSync } from "node:child_process"
import { existsSync, readFileSync, writeFileSync } from "node:fs"

const MARKDOWN_FENCE = /^(\s*)(`{3,}|~{3,})markdown\s*$/
const ANY_FENCE = /^\s*(`{3,}|~{3,})(.*)$/
const LIST_MARKER = /^\s*([-*+]|\d+[.)])(\s|$)/
const BLOCK_START = /^\s*(#|\||>|<|\[[^\]]+\]:|[-=_*]{3,}\s*$)/
const RULE = /^[-=_*]{3,}$/

/**
 * Lists the paths `.prettierignore` names, without its comments and blank lines.
 *
 * @returns The ignored paths, each a file or a folder ending in `/`.
 */
const listIgnoredPaths = () => {
  if (!existsSync(".prettierignore")) {
    return []
  }

  return readFileSync(".prettierignore", "utf8")
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#"))
}

/**
 * Tells whether a path is one `.prettierignore` names, or sits in a folder it names.
 *
 * @param path - The file's path from the repository's root.
 * @param ignoredPaths - The paths `.prettierignore` names.
 * @returns Whether the file is ignored.
 */
const isIgnored = (path, ignoredPaths) =>
  ignoredPaths.some((ignored) => (ignored.endsWith("/") ? path.startsWith(ignored) : path === ignored))

/**
 * Lists the Markdown files to check: those git tracks, apart from the ignored ones.
 *
 * @returns The files' paths from the repository's root.
 */
const listMarkdownFiles = () => {
  const ignoredPaths = listIgnoredPaths()
  const tracked = execFileSync("git", ["ls-files", "*.md"], { encoding: "utf8" }).split("\n").filter(Boolean)

  return tracked.filter((path) => !isIgnored(path, ignoredPaths))
}

/**
 * Tells whether a line opens a block of its own, so it never joins the line above.
 *
 * @param line - The line.
 * @returns Whether the line starts a block.
 */
const isBlockStart = (line) => LIST_MARKER.test(line) || BLOCK_START.test(line) || ANY_FENCE.test(line)

/**
 * Tells whether no line may join this one: a blank line, a heading, a table row, an HTML line, a rule,
 * a fence or a hard break.
 *
 * @param line - The line.
 * @returns Whether the line ends its block.
 */
const isBlockEnd = (line) => {
  const trimmed = line.trim()

  return (
    trimmed === "" ||
    /^[#|<]/.test(trimmed) ||
    RULE.test(trimmed) ||
    ANY_FENCE.test(line) ||
    line.endsWith("  ") ||
    line.endsWith("\\")
  )
}

/**
 * Joins the broken lines of a Markdown document: each paragraph and list item becomes one line. A
 * frontmatter at its start and its code fences stay as they are.
 *
 * @param lines - The document's lines, without their common indent.
 * @returns The joined lines, and the indexes of the lines that were joined to the one above.
 */
const joinBrokenLines = (lines) => {
  const joined = []
  const brokenIndexes = []
  let codeFence = null
  let inFrontmatter = lines[0] === "---"

  lines.forEach((line, index) => {
    if (inFrontmatter) {
      joined.push(line)
      inFrontmatter = index === 0 || line !== "---"
      return
    }

    const fence = line.match(ANY_FENCE)

    if (codeFence) {
      joined.push(line)
      codeFence = fence && fence[1].startsWith(codeFence) && !fence[2].trim() ? null : codeFence
      return
    }

    if (fence) {
      joined.push(line)
      codeFence = fence[1]
      return
    }

    const previous = joined[joined.length - 1]
    const canJoin = previous !== undefined && line.trim() !== "" && !isBlockStart(line) && !isBlockEnd(previous)

    if (canJoin) {
      joined[joined.length - 1] = `${previous.trimEnd()} ${line.trim()}`
      brokenIndexes.push(index)
      return
    }

    joined.push(line)
  })

  return { joined, brokenIndexes }
}

/**
 * Joins the broken lines inside each ```markdown fence of a file.
 *
 * @param text - The file's text.
 * @returns The fixed text, and the 1-based numbers of the lines that were broken.
 */
const fixMarkdownFences = (text) => {
  const lines = text.split("\n")
  const output = []
  const brokenLines = []
  let index = 0

  while (index < lines.length) {
    const opening = lines[index].match(MARKDOWN_FENCE)

    output.push(lines[index])
    index += 1

    if (!opening) {
      continue
    }

    const [, indent, ticks] = opening
    const contentStart = index
    const content = []

    while (index < lines.length && !isClosingFence(lines[index], indent, ticks)) {
      content.push(lines[index].startsWith(indent) ? lines[index].slice(indent.length) : lines[index].trimStart())
      index += 1
    }

    const { joined, brokenIndexes } = joinBrokenLines(content)

    output.push(...joined.map((line) => (line ? indent + line : line)))
    brokenLines.push(...brokenIndexes.map((brokenIndex) => contentStart + brokenIndex + 1))
  }

  return { fixed: output.join("\n"), brokenLines }
}

/**
 * Tells whether a line closes a fence opened with the given indent and ticks.
 *
 * @param line - The line.
 * @param indent - The indent of the opening fence.
 * @param ticks - The backticks or tildes of the opening fence.
 * @returns Whether the line closes the fence.
 */
const isClosingFence = (line, indent, ticks) => {
  const trimmed = line.trim()

  return line.startsWith(indent) && trimmed.startsWith(ticks) && trimmed.replaceAll(ticks[0], "") === ""
}

const shouldFix = process.argv.includes("--fix")
let brokenCount = 0

for (const path of listMarkdownFiles()) {
  const text = readFileSync(path, "utf8")
  const { fixed, brokenLines } = fixMarkdownFences(text)

  if (!brokenLines.length) {
    continue
  }

  brokenCount += brokenLines.length

  if (shouldFix) {
    writeFileSync(path, fixed)
    console.log(`Joined ${brokenLines.length} lines in ${path}`)
    continue
  }

  brokenLines.forEach((lineNumber) => console.log(`${path}:${lineNumber} breaks a paragraph inside a markdown fence`))
}

if (brokenCount && !shouldFix) {
  console.log("Run `pnpm format` to join them.")
  process.exit(1)
}
