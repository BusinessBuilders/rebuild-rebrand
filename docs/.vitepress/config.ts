import { defineConfig } from "vitepress";
import { readFileSync } from "node:fs";
import { dirname, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { readBrand } from "../../scripts/lib/brand.mjs";
import { BRAND } from "../../src/generatedBrand.js";
import {
  documentationRewrites,
  documentationSections,
} from "./documentation.js";

const documentationRoot = fileURLToPath(new URL("..", import.meta.url));
const rewrites: Record<string, string> = {
  ...documentationRewrites,
  "README.md": "documentation.md",
};

const svgDataUri = (repositoryPath: string): string =>
  `data:image/svg+xml;base64,${readFileSync(
    new URL(`../../${repositoryPath}`, import.meta.url),
  ).toString("base64")}`;
const brandMark = (file: string): string => svgDataUri(`brand/assets/${file}`);

const { colors } = readBrand();
const brandPalette = Object.entries(colors)
  .map(([name, value]) => `--rr-${name}:${value}`)
  .join(";");

export default defineConfig({
  title: BRAND.fullName,
  description: BRAND.description,
  lang: "en-US",
  base: `/${BRAND.technicalName}/`,
  appearance: "dark",
  head: [
    ["meta", { name: "theme-color", content: colors.primary }],
    [
      "link",
      {
        rel: "icon",
        type: "image/svg+xml",
        href: svgDataUri("website/public/assets/favicon.svg"),
      },
    ],
    ["style", {}, `:root{${brandPalette}}`],
  ],
  rewrites,
  markdown: {
    theme: { light: "github-light-default", dark: "github-dark-default" },
    config(md) {
      md.core.ruler.after("inline", "documentation-source-links", (state) => {
        const physicalPath =
          state.env.realPath ??
          (state.env.relativePath
            ? resolve(documentationRoot, state.env.relativePath)
            : null);
        if (physicalPath === null) return;
        const renderedPath =
          state.env.path ??
          resolve(
            documentationRoot,
            rewrites[state.env.relativePath] ?? state.env.relativePath,
          );
        for (const block of state.tokens) {
          for (const token of block.children ?? []) {
            const attribute =
              token.type === "link_open"
                ? "href"
                : token.type === "image"
                  ? "src"
                  : null;
            if (attribute === null) continue;
            const destination = token.attrGet(attribute);
            if (
              !destination ||
              /^(?:[a-z][a-z\d+.-]*:|[/#])/iu.test(destination)
            )
              continue;
            const separator = destination.search(/[?#]/u);
            const path =
              separator === -1 ? destination : destination.slice(0, separator);
            const suffix = separator === -1 ? "" : destination.slice(separator);
            const source = relative(
              documentationRoot,
              resolve(dirname(physicalPath), path),
            )
              .split(sep)
              .join("/");
            const rendered = relative(
              dirname(renderedPath),
              resolve(
                documentationRoot,
                source.startsWith("public/")
                  ? source.slice("public/".length)
                  : (rewrites[source] ?? source),
              ),
            )
              .split(sep)
              .join("/");
            token.attrSet(attribute, rendered + suffix);
          }
        }
      });
    },
  },
  srcExclude: ["readme/**"],
  themeConfig: {
    logo: {
      light: brandMark("monogram-ink.svg"),
      dark: brandMark("monogram.svg"),
      alt: BRAND.shortName,
    },
    nav: [
      { text: "Get started", link: "/installation" },
      { text: "Documentation", link: "/documentation" },
      { text: "Reference", link: "/mcp-contracts" },
      { text: "Issues", link: BRAND.issuesUrl },
    ],
    sidebar: [
      {
        text: "Documentation directory",
        items: [{ text: "All guides", link: "/documentation" }],
      },
      ...documentationSections.map((section) => ({
        text: section.text,
        collapsed: section.text !== "Getting started",
        items: section.items.map((item) => ({
          text: item.text,
          link: item.route,
        })),
      })),
    ],
    search: { provider: "local" },
    socialLinks: [{ icon: "github", link: BRAND.repositoryUrl }],
    editLink: {
      pattern: `${BRAND.repositoryUrl}/edit/main/docs/:path`,
    },
    footer: {
      message: "Released under the MIT License.",
      copyright: `An independent distribution based on <a href="${BRAND.upstreamRepositoryUrl}">${BRAND.upstreamName}</a>.`,
    },
  },
});
