import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

import { parse } from "@babel/parser";

import { escapeRegExp, readBrand } from "../lib/brand.mjs";

const ALLOWLIST = "scripts/verify/brand-names.allowlist.json";
const RULES = ["new-name", "old-name", "old-identifier", "phrase"];
const SCRIPT = /\.(?:[cm]?[jt]s|[jt]sx)$/u;
const MARKDOWN = /\.mdx?$/u;
const LITERAL_ROOTS = ["src/", "scripts/"];
const IDENTIFIER_ROOTS = [
  "src/",
  "tests/",
  "scripts/",
  ".github/",
  "examples/",
];
const AGENT_YAML = /^\.agents\/.*\.ya?ml$/u;
const PHRASE = /reverse[\s-]+engineer/giu;
const UPSTREAM_WORD = (name) =>
  new RegExp(`(?<![\\w$])${escapeRegExp(name)}(?![\\w$])`, "u");
const TOKEN = (name) =>
  new RegExp(`(?<![A-Za-z0-9])${escapeRegExp(name)}(?![A-Za-z0-9])`, "u");

const FIXES = {
  "new-name":
    "read the name from brand/brand.json: TypeScript imports BRAND from src/generatedBrand.ts or PRODUCT_IDENTITY from src/identity.ts, scripts call readBrand() from scripts/lib/brand.mjs, and a file that cannot read JSON gets a block written by scripts/generate-brand.mjs",
  "old-name":
    "write the product name as ${BRAND.shortName} in a template literal (brand.shortName in scripts); a file that cannot read JSON gets the line from scripts/generate-brand.mjs; if the text is file data or a compatibility identifier, add an exception with its reason",
  "old-identifier":
    "derive the package, command, server key, repository or website from brand/brand.json (BRAND in TypeScript, readBrand() in scripts, npm pack's report in workflows); if it is a compatibility identifier, upstream history or fixture data, add an exception with its reason",
  phrase:
    'say what the product does in other words: "software analysis", "binary analysis", "analyze", or "disassembler and decompiler" for a tool',
};

export const brandNamePatterns = (brand) => {
  const names = new Set(
    [
      brand.fullName,
      brand.shortName,
      brand.technicalName,
      brand.npmName,
      brand.cliCommand,
      brand.mcpServerKey,
      brand.skillName,
      brand.pluginName,
    ].flatMap((name) => [name, name.replaceAll("&", "&amp;")]),
  );
  return [...names].map((name) => ({ name, pattern: TOKEN(name) }));
};

const pathMatcher = (path) => {
  if (path.endsWith("/")) return (file) => file.startsWith(path);
  if (!path.includes("*")) return (file) => file === path;
  const pattern = new RegExp(
    `^${path
      .split("**/")
      .map((segment) =>
        segment
          .split("**")
          .map((part) => part.split("*").map(escapeRegExp).join("[^/]*"))
          .join(".*"),
      )
      .join("(?:.*/)?")}$`,
    "u",
  );
  return (file) => pattern.test(file);
};

const brandText = (brand, text) =>
  text
    .replaceAll("{full}", brand.fullName)
    .replaceAll("{short}", brand.shortName)
    .replaceAll("{technical}", brand.technicalName)
    .replaceAll("{npm}", brand.npmName)
    .replaceAll("{command}", brand.cliCommand)
    .replaceAll("{registry}", brand.mcpRegistryName)
    .replaceAll("{repository}", brand.repositoryUrl)
    .replaceAll("{homepage}", brand.homepageUrl)
    .replaceAll("{issues}", brand.issuesUrl)
    .replaceAll("{icon}", brand.pluginIcon)
    .replaceAll("{skill}", brand.skillName)
    .replaceAll("{website}", brand.websiteUrl);

export const parseExceptions = (raw, brand) => {
  if (!Array.isArray(raw?.exceptions))
    throw new Error(`${ALLOWLIST} must hold an "exceptions" array`);
  return raw.exceptions.map((entry, index) => {
    const where = `${ALLOWLIST} exception ${String(index + 1)}`;
    if (entry.rule !== "all" && !RULES.includes(entry.rule))
      throw new Error(`${where} names an unknown rule`);
    if (typeof entry.path !== "string" || entry.path.length === 0)
      throw new Error(`${where} needs a path`);
    if (typeof entry.reason !== "string" || entry.reason.trim().length === 0)
      throw new Error(`${where} (${entry.path}) needs a reason`);
    for (const field of ["text", "equals"])
      if (entry[field] !== undefined && typeof entry[field] !== "string")
        throw new Error(`${where} (${entry.path}) has a non-string ${field}`);
    if (
      entry.region !== undefined &&
      (typeof entry.region?.start !== "string" ||
        typeof entry.region.end !== "string")
    )
      throw new Error(
        `${where} (${entry.path}) needs a region with start and end markers`,
      );
    return {
      ...entry,
      ...(entry.text === undefined
        ? {}
        : { text: brandText(brand, entry.text) }),
      matches: pathMatcher(entry.path),
      used: false,
    };
  });
};

const literalTexts = (path, source) => {
  const texts = [];
  const visit = (node) => {
    if (node === null || typeof node !== "object") return;
    if (Array.isArray(node)) {
      for (const item of node) visit(item);
      return;
    }
    if (
      node.type === "StringLiteral" ||
      node.type === "DirectiveLiteral" ||
      node.type === "TemplateElement" ||
      node.type === "RegExpLiteral"
    )
      texts.push({
        line: node.loc.start.line,
        text:
          node.type === "TemplateElement"
            ? (node.value.cooked ?? node.value.raw)
            : node.type === "RegExpLiteral"
              ? node.pattern
              : node.value,
      });
    for (const [key, value] of Object.entries(node))
      if (key !== "loc" && key !== "comments" && key !== "tokens") visit(value);
  };
  visit(
    parse(source, {
      sourceFilename: path,
      sourceType: "unambiguous",
      attachComment: false,
      plugins: [
        ...(path.endsWith("x") ? ["jsx"] : []),
        ...(/\.(?:[cm]?ts|tsx)$/u.test(path)
          ? [["typescript", { dts: /\.d\.[cm]?ts$/u.test(path) }]]
          : []),
      ],
    }).program,
  );
  return texts;
};

const isText = (bytes) => !bytes.subarray(0, 8192).includes(0);

export const brandNameFindings = ({ files, read, brand, exceptions }) => {
  const namePatterns = brandNamePatterns(brand);
  const upstream = UPSTREAM_WORD(brand.upstream.name);
  const identifiers = brand.upstream.identifiers.map((name) => ({
    name,
    pattern: TOKEN(name),
  }));
  const findings = [];
  const insideRegion = (region, lines, line) => {
    let inside = false;
    for (const [index, text] of lines.entries()) {
      if (text.includes(region.start)) inside = true;
      else if (text.includes(region.end)) inside = false;
      if (index + 1 === line) return inside;
    }
    return false;
  };
  const excepted = (rule, file, context, line, lines) => {
    const entry = exceptions.find(
      (candidate) =>
        (candidate.rule === "all" || candidate.rule === rule) &&
        candidate.matches(file) &&
        (candidate.text === undefined || context.includes(candidate.text)) &&
        (candidate.equals === undefined || context === candidate.equals) &&
        (candidate.region === undefined ||
          insideRegion(candidate.region, lines, line)),
    );
    if (entry !== undefined) entry.used = true;
    return entry !== undefined;
  };
  const report = (rule, file, line, context, detail, lines = []) => {
    if (!excepted(rule, file, context, line, lines))
      findings.push({ rule, file, line, detail });
  };
  for (const file of files) {
    const bytes = read(file);
    if (bytes === undefined || !isText(bytes)) continue;
    const source = bytes.toString("utf8");
    const checksLiterals =
      SCRIPT.test(file) && LITERAL_ROOTS.some((root) => file.startsWith(root));
    const hasUpstream = checksLiterals && upstream.test(source);
    const hasUpstreamLine = AGENT_YAML.test(file) && upstream.test(source);
    const hasName =
      !MARKDOWN.test(file) &&
      namePatterns.some(({ pattern }) => pattern.test(source));
    const phrases = [...source.matchAll(PHRASE)];
    const hasIdentifier =
      !MARKDOWN.test(file) &&
      (!file.includes("/") ||
        IDENTIFIER_ROOTS.some((root) => file.startsWith(root))) &&
      identifiers.some(({ pattern }) => pattern.test(source));
    if (
      !hasUpstream &&
      !hasUpstreamLine &&
      !hasName &&
      !hasIdentifier &&
      phrases.length === 0
    )
      continue;
    const lines = source.split("\n");
    if (hasName)
      for (const [index, text] of lines.entries())
        for (const { name, pattern } of namePatterns)
          if (pattern.test(text))
            report(
              "new-name",
              file,
              index + 1,
              text,
              `types the product name ${JSON.stringify(name)}`,
              lines,
            );
    if (hasIdentifier)
      for (const [index, text] of lines.entries())
        for (const { name, pattern } of identifiers)
          if (pattern.test(text))
            report(
              "old-identifier",
              file,
              index + 1,
              text,
              `names the upstream identifier ${JSON.stringify(name)}`,
              lines,
            );
    for (const match of phrases) {
      const line = source.slice(0, match.index).split("\n").length;
      report(
        "phrase",
        file,
        line,
        lines.slice(line - 1, line + 1).join("\n"),
        `uses the phrase ${JSON.stringify(match[0].replace(/\s+/gu, " "))}`,
      );
    }
    if (hasUpstreamLine)
      for (const [index, text] of lines.entries())
        if (upstream.test(text))
          report(
            "old-name",
            file,
            index + 1,
            text,
            `types the former product name ${JSON.stringify(brand.upstream.name)}`,
          );
    if (hasUpstream)
      for (const { line, text } of literalTexts(file, source))
        if (upstream.test(text))
          report(
            "old-name",
            file,
            line,
            text,
            `types the former product name ${JSON.stringify(brand.upstream.name)} in a string`,
          );
  }
  const unused = exceptions
    .filter(
      (entry) =>
        (entry.text !== undefined || entry.equals !== undefined) && !entry.used,
    )
    .map((entry) => ({
      path: entry.path,
      text: entry.equals ?? entry.text,
      rule: entry.rule,
      remaining:
        entry.text === undefined
          ? []
          : files.filter(entry.matches).flatMap((file) => {
              const bytes = read(file);
              if (bytes === undefined || !isText(bytes)) return [];
              return bytes
                .toString("utf8")
                .split("\n")
                .flatMap((text, index) =>
                  text.includes(entry.text)
                    ? [{ file, line: index + 1, text: text.trim() }]
                    : [],
                );
            }),
    }));
  return { findings, unused };
};

const area = (file) => {
  const [first, second] = file.split("/");
  return second === undefined ? "(repository root)" : `${first}/`;
};

export const formatBrandNameReport = ({ findings, unused }) => {
  const lines = [];
  for (const rule of RULES) {
    const matching = findings.filter((finding) => finding.rule === rule);
    if (matching.length === 0) continue;
    const areas = new Map();
    for (const finding of matching)
      areas.set(area(finding.file), (areas.get(area(finding.file)) ?? 0) + 1);
    lines.push(
      "",
      `${rule}: ${String(matching.length)} finding(s) in ${[...areas]
        .map(([name, count]) => `${name} (${String(count)})`)
        .join(", ")}`,
      `  Fix: ${FIXES[rule]}.`,
      ...matching.map(
        (finding) =>
          `  ${finding.file}:${String(finding.line)}: ${finding.detail}`,
      ),
    );
  }
  const gone = unused.filter((entry) => entry.remaining.length === 0);
  const stale = unused.filter((entry) => entry.remaining.length > 0);
  if (gone.length > 0)
    lines.push(
      "",
      `${ALLOWLIST}: ${String(gone.length)} exception(s) no longer match anything; remove them:`,
      ...gone.map(
        (entry) =>
          `  ${entry.rule} ${entry.path}: ${JSON.stringify(entry.text)}`,
      ),
    );
  if (stale.length > 0)
    lines.push(
      "",
      `${ALLOWLIST}: ${String(stale.length)} exception(s) no longer find the product name, but the text they cover is still there. Those lines may still hold an earlier name, for example a path written before a rename: make them follow brand/brand.json (or use a pattern that cannot go stale), then update or remove the exception:`,
      ...stale.flatMap((entry) => [
        `  ${entry.rule} ${entry.path}: ${JSON.stringify(entry.text)}`,
        ...entry.remaining.map(
          (place) => `    ${place.file}:${String(place.line)}: ${place.text}`,
        ),
      ]),
    );
  return lines.join("\n");
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const files = execFileSync(
    "git",
    ["ls-files", "-z", "--cached", "--others", "--exclude-standard"],
    { cwd: root, encoding: "utf8", maxBuffer: 256 * 1024 * 1024 },
  )
    .split("\0")
    .filter((file) => file.length > 0);
  const brand = readBrand();
  const result = brandNameFindings({
    files,
    read: (file) => {
      try {
        return readFileSync(join(root, file));
      } catch (cause) {
        if (cause?.code === "ENOENT" || cause?.code === "EISDIR")
          return undefined;
        throw cause;
      }
    },
    brand,
    exceptions: parseExceptions(
      JSON.parse(readFileSync(join(root, ALLOWLIST), "utf8")),
      brand,
    ),
  });
  if (result.findings.length > 0 || result.unused.length > 0) {
    process.stderr.write(
      `Brand check failed. The product name lives in brand/brand.json; exceptions live in ${ALLOWLIST}, each with its reason.\n${formatBrandNameReport(result)}\n`,
    );
    process.exitCode = 1;
  } else
    process.stdout.write(
      `Brand check passed for ${String(files.length)} files.\n`,
    );
}
