import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";

import {
  BRAND_FILE,
  escapeRegExp,
  parseBrand,
  readBrand,
} from "../../../scripts/lib/brand.mjs";
import {
  brandNameFindings,
  formatBrandNameReport,
  parseExceptions,
} from "../../../scripts/verify/brand-names.mjs";

const brand = readBrand();
const former = brand.upstream.name;
const phrase = ["reverse", "engineering"].join("-");

const check = (
  files: Readonly<Record<string, string>>,
  exceptions: readonly Record<string, string>[] = [],
) =>
  brandNameFindings({
    files: Object.keys(files),
    read: (file) => Buffer.from(files[file] ?? ""),
    brand,
    exceptions: parseExceptions({ exceptions }, brand),
  });

it("reports the product name typed outside the brand file, with its line", () => {
  const result = check({
    "src/message.ts": `export const a = 1;\nexport const b = "${brand.shortName} is ready";\n`,
    "README.md": `# ${brand.fullName}\n`,
    "website/page.html": `<h1>${brand.fullName.replaceAll("&", "&amp;")}</h1>\n`,
  });
  expect(
    result.findings.map(({ rule, file, line }) => [rule, file, line]),
  ).toEqual([
    ["new-name", "src/message.ts", 2],
    ["new-name", "website/page.html", 1],
  ]);
  expect(formatBrandNameReport(result)).toContain("src/message.ts:2: ");
});

it("reports the former name in a string, and leaves comments, identifiers and environment names alone", () => {
  const result = check({
    "src/a.ts": `// ${former} note\nconst ${former}_LIMIT = process.env.${former}_HOME;\nexport const text = \`restart ${former} now\`;\n`,
    "scripts/b.mjs": `console.log("${former} failed");\n`,
    "tests/c.test.ts": `it("${former} title", () => {});\n`,
  });
  expect(
    result.findings.map(({ rule, file, line }) => [rule, file, line]),
  ).toEqual([
    ["old-name", "src/a.ts", 3],
    ["old-name", "scripts/b.mjs", 1],
  ]);
});

it("reports the wording rule's phrase in any readable file, across a line break", () => {
  const result = check({
    "docs/guide.md": `A tool for ${phrase.replace("-", "\n")} work.\n`,
    "src/ReverseEngineeringService.ts":
      "export class ReverseEngineeringService {}\n",
  });
  expect(result.findings).toMatchObject([
    { rule: "phrase", file: "docs/guide.md", line: 1 },
  ]);
});

it("honours an exception only where its rule, path and text match, and names one that matches nothing", () => {
  const files = {
    "src/marker.ts": `export const marker = "${former} setting rejected: ";\nexport const other = "${former} is ready";\n`,
  };
  const exceptions = [
    {
      rule: "old-name",
      path: "src/marker.ts",
      text: "setting rejected",
      reason: "bridge marker",
    },
    {
      rule: "old-name",
      path: "src/absent.ts",
      text: "never present",
      reason: "stale",
    },
  ];
  const result = check(files, exceptions);
  expect(result.findings.map(({ file, line }) => [file, line])).toEqual([
    ["src/marker.ts", 2],
  ]);
  expect(result.unused).toEqual([
    {
      rule: "old-name",
      path: "src/absent.ts",
      text: "never present",
      remaining: [],
    },
  ]);
});

it("refuses an exception without a reason", () => {
  expect(() =>
    parseExceptions(
      { exceptions: [{ rule: "phrase", path: "docs/", reason: " " }] },
      brand,
    ),
  ).toThrow(/needs a reason/u);
});

it("accepts generated text only inside its marked region and only with the brand's own address", () => {
  const page = [
    "<head>",
    "<!-- site:links:start -->",
    `<link rel="canonical" href="${brand.websiteUrl}/" />`,
    `<meta name="note" content="${brand.shortName.replaceAll("&", "&amp;")} typed by hand" />`,
    "<!-- site:links:end -->",
    `<p>${brand.websiteUrl}/guide</p>`,
    "</head>",
  ].join("\n");
  const result = check({ "website/public/guides/a/index.html": page }, [
    {
      rule: "new-name",
      path: "website/public/**/*.html",
      text: "{website}",
      region: {
        start: "<!-- site:links:start -->",
        end: "<!-- site:links:end -->",
      } as unknown as string,
      reason: "written by the site generator",
    },
  ]);
  expect(result.findings.map(({ line }) => line)).toEqual([4, 6]);
  expect(result.unused).toEqual([]);
});

it("reports each upstream identifier in code, tests, scripts, workflows and regular expressions, and leaves prose and other folders alone", () => {
  const identifier = brand.upstream.identifiers.find(
    (name) => !name.startsWith("reverse"),
  );
  if (identifier === undefined) throw new Error("Expected an identifier");
  const result = check({
    "src/a.ts": `export const a = 1;\nexport const tag = "${identifier}-1.0.0";\n`,
    "scripts/b.mjs": `const pattern = /^${escapeRegExp(identifier)}@/u;\n`,
    ".github/workflows/c.yml": `run: node node_modules/${identifier}/scripts/rea.mjs\n`,
    "tests/d.test.ts": `expect(name).toBe("${identifier}");\n`,
    "install.sh": `echo ${identifier}\n`,
    "docs/e.md": `Upstream published ${identifier}.\n`,
    "website/f.html": `<p>${identifier}</p>\n`,
    "src/g.ts": `export const word = "x${identifier}y";\n`,
  });
  expect(
    result.findings.map(({ rule, file, line }) => [rule, file, line]),
  ).toEqual([
    ["old-identifier", "src/a.ts", 2],
    ["old-identifier", "scripts/b.mjs", 1],
    ["old-identifier", ".github/workflows/c.yml", 1],
    ["old-identifier", "tests/d.test.ts", 1],
    ["old-identifier", "install.sh", 1],
  ]);
  for (const name of brand.upstream.identifiers)
    expect(
      check({
        "src/x.ts": `export const v = ${JSON.stringify(name)};\n`,
      }).findings.filter(({ rule }) => rule === "old-identifier"),
    ).toHaveLength(1);
});

it("reports the former name inside a regular expression literal", () => {
  const result = check({
    "scripts/r.mjs": `assert.match(text, /${former} reads an image/u);\n`,
  });
  expect(
    result.findings.map(({ rule, file, line }) => [rule, file, line]),
  ).toEqual([["old-name", "scripts/r.mjs", 1]]);
});

it("accepts only the generated package.json fields", () => {
  const exceptions = parseExceptions(
    JSON.parse(
      readFileSync(
        new URL(
          "../../../scripts/verify/brand-names.allowlist.json",
          import.meta.url,
        ),
        "utf8",
      ),
    ),
    brand,
  );
  const alias = brand.cliAliases.find((name) =>
    brand.upstream.identifiers.includes(name),
  );
  if (alias === undefined) throw new Error("Expected an upstream alias");
  const manifest = [
    "{",
    `  "name": "${brand.npmName}",`,
    `  "homepage": "${brand.homepageUrl}",`,
    '  "bin": {',
    `    "${brand.cliCommand}": "scripts/rea.mjs",`,
    `    "${alias}": "scripts/rea.mjs"`,
    "  },",
    '  "scripts": {',
    `    "doctor": "${brand.cliCommand} doctor --json"`,
    "  }",
    "}",
  ].join("\n");
  const result = brandNameFindings({
    files: ["package.json"],
    read: () => Buffer.from(manifest),
    brand,
    exceptions,
  });
  expect(
    result.findings.map(({ rule, file, line }) => [rule, file, line]),
  ).toEqual([["new-name", "package.json", 9]]);
});

describe("brand file validation", () => {
  const raw = () =>
    JSON.parse(readFileSync(BRAND_FILE, "utf8")) as Record<string, unknown> & {
      name: Record<string, string>;
      upstream: Record<string, unknown>;
      compatibility: Record<string, unknown>;
    };

  it.each(['"', "$", "`", "\\", "\n"])(
    "refuses a display name containing %j",
    (character) => {
      for (const field of ["full", "short"] as const) {
        const value = raw();
        value.name[field] = `Name${character}Here`;
        expect(() => parseBrand(value)).toThrow(
          new RegExp(`name\\.${field} must not contain`, "u"),
        );
      }
    },
  );

  it("keeps the registry description within the MCP Registry limit", () => {
    expect(readBrand().registryDescription.length).toBeLessThanOrEqual(100);
    const value = raw();
    value.registryDescription = "x".repeat(101);
    expect(() => parseBrand(value)).toThrow(
      /registryDescription must be at most 100 characters/u,
    );
  });

  it("refuses former short names that repeat the current one", () => {
    const value = raw();
    value.compatibility.formerShortNames = [value.name.short];
    expect(() => parseBrand(value)).toThrow(
      /formerShortNames must not repeat name\.short/u,
    );
  });

  it("requires the upstream identifiers the brand check looks for", () => {
    const value = raw();
    value.upstream.identifiers = [];
    expect(() => parseBrand(value)).toThrow(
      /upstream\.identifiers must be a non-empty array/u,
    );
  });
});

it("reports the former name in agent skill YAML, which cannot read the brand file", () => {
  const result = check({
    ".agents/skills/a/agents/openai.yaml": `interface:\n  display_name: "${former} bug fix"\n`,
    ".github/workflows/b.yml": `name: ${former} lane\n`,
  });
  expect(
    result.findings.map(({ rule, file, line }) => [rule, file, line]),
  ).toEqual([["old-name", ".agents/skills/a/agents/openai.yaml", 2]]);
});

it("points at the lines an exception still covers when they no longer hold the product name", () => {
  const stalePath = `".agents/skills/an-earlier-name/SKILL.md",`;
  const result = check(
    {
      "turbo.json": `{\n  "inputs": [\n    ${stalePath}\n    "src/a.ts"\n  ]\n}\n`,
    },
    [
      {
        rule: "new-name",
        path: "turbo.json",
        text: ".agents/skills/",
        reason: "skill folder path",
      },
    ],
  );
  expect(result.findings).toEqual([]);
  expect(result.unused).toEqual([
    {
      rule: "new-name",
      path: "turbo.json",
      text: ".agents/skills/",
      remaining: [{ file: "turbo.json", line: 3, text: stalePath }],
    },
  ]);
  const report = formatBrandNameReport(result);
  expect(report).toContain("may still hold an earlier name");
  expect(report).toContain(`turbo.json:3: ${stalePath}`);
  expect(report).not.toContain("no longer match anything; remove them");
});
