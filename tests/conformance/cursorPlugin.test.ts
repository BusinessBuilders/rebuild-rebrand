import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import {
  cursorMarketplaceInstallLinkIssues,
  cursorPluginBundleIssues,
  inspectCursorPluginBundle,
  syncCursorPluginSkill,
} from "../../scripts/lib/cursor-plugin-bundle.mjs";
import { createTestTempDirectory } from "../fixtures/temporaryDirectory.js";
import { BRAND } from "../../src/generatedBrand.js";
import { readBrand } from "../../scripts/lib/brand.mjs";

const brand = readBrand();

const repositoryRoot = process.cwd();

const authoredSkill = async (
  root: string,
  files: Readonly<Record<string, string>>,
) => {
  await writeFile(
    join(root, "package.json"),
    JSON.stringify({ name: BRAND.packageName, version: "9.9.9" }),
  );
  for (const [path, content] of Object.entries(files)) {
    const target = join(root, `.agents/skills/${BRAND.skillName}`, path);
    await mkdir(join(target, ".."), { recursive: true });
    await writeFile(target, content);
  }
};

describe("Cursor Marketplace plugin", () => {
  it("ships the skill and the pinned npm server from the package version", async () => {
    const inspected = await inspectCursorPluginBundle(repositoryRoot);
    expect(inspected.issues).toEqual([]);
    expect(inspected.packageVersion).toBe(inspected.manifest.version);
    expect(inspected.mcp.mcpServers[BRAND.mcpServerKey]).toEqual({
      command: "npx",
      args: ["-y", `${BRAND.packageName}@${inspected.packageVersion}`, "mcp"],
    });
  });

  it("keeps the committed skill synchronized with the authored skill", async () => {
    await expect(
      syncCursorPluginSkill({ root: repositoryRoot, check: true }),
    ).resolves.toBeUndefined();
  });

  it("pins each analysis occurrence independently of setup wording", async () => {
    const root = await createTestTempDirectory("rea-cursor-plugin-pin-");
    await authoredSkill(root, {
      "SKILL.md": [
        "---",
        `name: ${BRAND.skillName}`,
        `description: Use ${BRAND.shortName}`,
        "---",
        "",
        `Run \`npx ${BRAND.packageName}@latest setup\` to update.`,
        `For setup notes, use \`npx -y ${BRAND.packageName}@latest analyze-javascript-application setup --json\`.`,
        `Run \`npx ${BRAND.packageName}@latest setup\`; then \`npx ${BRAND.packageName}@latest inspect-artifact setup.bin\`.`,
        `Use \`npx -y ${BRAND.packageName}@latest\` when no CLI is installed.`,
        `Keep other-package@latest and not-${BRAND.packageName}@latest unrelated.`,
        "",
      ].join("\n"),
    });
    await syncCursorPluginSkill({ root, check: false });
    const shipped = await readFile(
      join(root, `.cursor-plugin/skills/${BRAND.skillName}/SKILL.md`),
      "utf8",
    );
    expect(
      shipped.match(
        new RegExp(String.raw`${BRAND.packageName}@latest setup`, "gu"),
      ),
    ).toHaveLength(2);
    expect(shipped).toContain(
      `${BRAND.packageName}@9.9.9 analyze-javascript-application setup`,
    );
    expect(shipped).toContain(
      `${BRAND.packageName}@9.9.9 inspect-artifact setup.bin`,
    );
    expect(shipped).toContain(`npx -y ${BRAND.packageName}@9.9.9\``);
    expect(shipped).toContain("other-package@latest");
    expect(shipped).toContain(`not-${BRAND.packageName}@latest`);
    await expect(
      syncCursorPluginSkill({ root, check: true }),
    ).resolves.toBeUndefined();
  });

  it("does not publish an MCP-only Cursor install link", async () => {
    const documents = await Promise.all(
      [
        "README.md",
        "docs/getting-started/installation.md",
        ".cursor-plugin/plugin.json",
        "mcp.json",
      ].map(async (path) => ({
        path,
        text: await readFile(join(repositoryRoot, path), "utf8"),
      })),
    );
    expect(cursorMarketplaceInstallLinkIssues(documents)).toEqual([]);
  });

  it("reports each drifted manifest field without accepting a partial server", () => {
    const aligned = {
      manifest: {
        name: brand.pluginName,
        version: "6.8.0",
        description: brand.pluginDescription,
        author: { name: brand.publisherName },
        repository: `${BRAND.repositoryUrl}`,
        license: "MIT",
        keywords: [...brand.pluginKeywords],
        skills: ".cursor-plugin/skills",
        logo: brand.pluginIcon,
      },
      mcp: {
        mcpServers: {
          [BRAND.mcpServerKey]: {
            command: "npx",
            args: ["-y", `${BRAND.packageName}@6.8.0`, "mcp"],
          },
        },
      },
      packageVersion: "6.8.0",
      logoExists: true,
      skillNames: [BRAND.skillName],
      skillFrontmatter: {
        name: BRAND.skillName,
        description: `Use ${BRAND.shortName}`,
      },
    };
    expect(cursorPluginBundleIssues(aligned)).toEqual([]);
    expect(
      cursorPluginBundleIssues({
        ...aligned,
        skillContent: `Setup notes: npx ${BRAND.packageName}@latest inspect-artifact setup.bin`,
      }).map(({ field }) => field),
    ).toEqual(["skill.specifier"]);
    expect(
      cursorPluginBundleIssues({
        ...aligned,
        skillContent: `npx ${BRAND.packageName}@latest setup; other-package@latest`,
      }),
    ).toEqual([]);

    expect(
      cursorPluginBundleIssues({
        ...aligned,
        manifest: { ...aligned.manifest, name: "other", mcpServers: {} },
        mcp: {
          mcpServers: {
            [BRAND.mcpServerKey]: {
              command: "node",
              args: ["dist/mcp/main.js"],
            },
          },
        },
        logoExists: false,
        skillNames: ["rea-tool-design", BRAND.skillName],
      }).map(({ field }) => field),
    ).toEqual([
      "name",
      "mcpServers",
      "logo.file",
      "mcp.args",
      "skills.entries",
    ]);
  });

  it("fails closed when the synced skill is missing, edited, or extended", async () => {
    const root = await createTestTempDirectory("rea-cursor-plugin-skill-");
    await authoredSkill(root, {
      "SKILL.md": `---\nname: ${BRAND.skillName}\ndescription: Use ${BRAND.shortName}\n---\n\n# ${BRAND.shortName}\n`,
      "references/guide.md": "# Guide\n",
    });
    await syncCursorPluginSkill({ root, check: false });
    const skill = join(
      root,
      `.cursor-plugin/skills/${BRAND.skillName}/SKILL.md`,
    );
    expect(await readFile(skill, "utf8")).toBe(
      `---\nname: ${BRAND.skillName}\ndescription: Use ${BRAND.shortName}\n---\n\n# ${BRAND.shortName}\n`,
    );
    await expect(
      syncCursorPluginSkill({ root, check: true }),
    ).resolves.toBeUndefined();
    await writeFile(skill, "edited\n");
    await expect(
      syncCursorPluginSkill({ root, check: true }),
    ).rejects.toMatchObject({ code: "cursor_plugin_skill_stale" });
    await syncCursorPluginSkill({ root, check: false });
    await writeFile(
      join(
        root,
        `.cursor-plugin/skills/${BRAND.skillName}/references/extra.md`,
      ),
      "extra\n",
    );
    await expect(
      syncCursorPluginSkill({ root, check: true }),
    ).rejects.toMatchObject({ code: "cursor_plugin_skill_inventory" });
  });
});
