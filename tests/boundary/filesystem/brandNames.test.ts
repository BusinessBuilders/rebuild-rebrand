import { expect, it } from "vitest";

import { readBrand } from "../../../scripts/lib/brand.mjs";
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
    { rule: "old-name", path: "src/absent.ts", text: "never present" },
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
