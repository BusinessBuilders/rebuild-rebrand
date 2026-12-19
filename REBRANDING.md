# Rebranding record: REA to Rebuild & Rebrand

This file records how the open-source project REA became **Rebuild & Rebrand**
(R&R): what changed, what stayed the same on purpose, what still needs work, and
how to rename the product again. It is written for the people who maintain this
repository. For the original project and how to merge its later changes, read
[UPSTREAM.md](UPSTREAM.md).

It covers every change on the `rebrand` branch since upstream commit
`a8cfec48ca3761c1a8f73f336d2f784d07032c6e` (REA 7.1.0). Counts were measured on
2026-12-19 at `rebrand` commit `c4b95b0537` unless a row names another source.
Each section gives the command, so you can measure again.

## Summary

- **The same product underneath.** Every feature, provider, integration and
  platform of REA is still here. The MCP server offers the same 289 tools, with
  the same names, as upstream, and the CLI lists the same 233 commands (see
  [Build and test results](#build-and-test-results)).
- **A new identity, read from one file.** The name, package, primary command,
  MCP server key, skill, plugins, descriptions, messages, documentation,
  website, translations and images now say Rebuild & Rebrand. Code, manifests,
  the installer, the website and the documentation site read the name from
  [`brand/brand.json`](brand/brand.json).
- **New wording.** Wherever a person reads it, "reverse engineer" is replaced by
  plain words for the same activity: software analysis, binary analysis,
  analyze, look inside. No capability was removed or softened; R&R still
  decompiles, disassembles, inspects apps without source and traces runtimes.
- **Compatibility kept.** `REA_*` environment variables, `rea.json`, cache
  folders, provider ids, Evidence kinds, MCP tool names and schemas, everything
  in `bridge/` and `native/`, and the `rea` and `rea-agents` commands are
  unchanged, so existing configuration, saved Evidence and integrations keep
  working.
- **Nothing is published yet.** There is no npm package, GitHub repository or
  website for R&R yet. It runs from a source checkout ([INSTALL.md](INSTALL.md)).

## The identity

| What                                                                | Value                                                                                                             | Key in `brand/brand.json`                                         |
| ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| Full name (titles, first mention)                                   | Rebuild & Rebrand                                                                                                 | `name.full`                                                       |
| Short name (running text, messages)                                 | R&R                                                                                                               | `name.short`                                                      |
| Technical name                                                      | `rebuild-rebrand`                                                                                                 | `name.technical`                                                  |
| Tagline                                                             | Understand. Reimagine. Rebuild.                                                                                   | `tagline`                                                         |
| Description                                                         | Understand how any app, binary or website works, from your terminal or coding agent, with one CLI and MCP server. | `description`                                                     |
| npm package                                                         | `rebuild-rebrand`                                                                                                 | `package.npmName`                                                 |
| CLI command                                                         | `rebuild-rebrand`, with the aliases `rea` and `rea-agents`                                                        | `package.cliCommand`, `package.cliAliases`                        |
| MCP server key                                                      | `rebuild-rebrand`                                                                                                 | `package.mcpServerKey`                                            |
| MCP Registry name                                                   | `io.github.BusinessBuilders/rebuild-rebrand`                                                                      | `package.mcpRegistryName`                                         |
| MCP Registry description (100 characters at most)                   | Understand how any app or binary works from your terminal or agent with one CLI and MCP server.                   | `registryDescription`                                             |
| Skill and plugin name                                               | `rebuild-rebrand`                                                                                                 | `package.skillName`, `package.pluginName`                         |
| Plugin icon                                                         | `assets/rebuild-rebrand-plugin.png`                                                                               | `package.pluginIcon`                                              |
| Publisher                                                           | Business Builders, https://github.com/BusinessBuilders                                                            | `publisher`                                                       |
| Repository and issues                                               | https://github.com/BusinessBuilders/rebuild-rebrand (not created yet)                                             | `links.repository`, `homepage`, `issues`                          |
| Website                                                             | https://businessbuilders.github.io/rebuild-rebrand (not deployed yet)                                             | `links.website`                                                   |
| Colors                                                              | primary `#101114`, secondary `#23262D`, accent `#4F8CFF`, text `#F5F5F5`                                          | `colors`                                                          |
| Upstream record                                                     | REA, https://github.com/morluto/rea, MIT, base commit and version                                                 | `upstream`                                                        |
| Upstream identifiers (the brand check reports them)                 | `rea-agents`, `reverse-engineer-anything`, `morluto/rea`, `rea.tools`, `mcp__rea__`                               | `upstream.identifiers`                                            |
| Compatibility names                                                 | settings file `rea.json`, environment prefix `REA_`                                                               | `compatibility.configFileName`, `compatibility.environmentPrefix` |
| Former short names (saved Evidence recorded under them still loads) | `REA`                                                                                                             | `compatibility.formerShortNames`                                  |

The file also holds the short and plugin descriptions, the keywords and the
three example prompts that the plugin manifests show. `scripts/lib/brand.mjs`
validates it: the full and short names may not contain `"`, `$`, a backtick, a
backslash or a line break; the registry description is at most 100 characters;
the former short names must not repeat each other or the current short name;
colors must be `#RRGGBB`.

### How each part reads the name

| Part                                                        | How it gets the name                                                                                                                                                                                                        |
| ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| TypeScript source: CLI, MCP server, setup, messages, logs   | imports `BRAND` from `src/generatedBrand.ts` or `PRODUCT_IDENTITY` from `src/identity.ts`                                                                                                                                   |
| Node scripts (`.mjs`)                                       | `readBrand()` from `scripts/lib/brand.mjs`, which also validates the file and rejects a color that is not `#RRGGBB`                                                                                                         |
| Manifests, installer, GitHub Actions example                | written by `npm run metadata:generate` (list below)                                                                                                                                                                         |
| Website                                                     | `scripts/website_brand.py` renders `{{brand.*}}` tokens when the site is built: 1,016 token uses in `website/` outside the translation catalogs. See [website/README.md](website/README.md#brand-tokens)                    |
| Documentation site                                          | `docs/.vitepress/config.ts` reads `BRAND` (title, description, links, base path) and `readBrand()` (palette). The logo and tab icon are embedded from `brand/assets/` and `website/public/assets/favicon.svg` at build time |
| Markdown: README, INSTALL, `docs/`, skills, issue templates | written text. The project rules allow the name in Markdown                                                                                                                                                                  |

### Commands

- **`npm run metadata:generate`** runs `scripts/generate-brand.mjs`, then
  `scripts/generate-package-metadata.mjs`. It writes `src/generatedBrand.ts`;
  `package.json` (name, `mcpName`, description, repository, homepage, bugs,
  keywords, `bin`, `files`); the root entry of `package-lock.json`;
  `server.json`; `mcp.json`; `.claude-plugin/plugin.json` and
  `marketplace.json`; `.codex-plugin/plugin.json` and `mcp.json`;
  `.cursor-plugin/plugin.json`; `.agents/plugins/marketplace.json`;
  `release-please-config.json`; the names block at the top of `install.sh`;
  `examples/github-actions/rea-analysis.yml`; and
  `src/generatedPackageMetadata.ts`. It stops with an error when the plugin icon
  the brand file names is missing.
- **`npm run metadata:check`** fails when any of those files differs from the
  brand file. It runs inside `npm run check` and `npm run build:direct`.
- **`npm run brand:check`** runs `scripts/verify/brand-names.mjs` and is the last
  step of `npm run lint`. It has four rules: the new name typed outside
  `brand/`, generated files and Markdown (`new-name`); the old name `REA` in a
  string or regular expression in `src/` or `scripts/` (`old-name`); an
  upstream identifier from `upstream.identifiers`, as a whole token, in any
  non-Markdown file under `src/`, `tests/`, `scripts/`, `.github/`, `examples/`
  or the repository root (`old-identifier`); and the phrase "reverse engineer"
  in any readable file (`phrase`). Each finding prints the file, the line and the
  fix. Exceptions live in `scripts/verify/brand-names.allowlist.json`, each with
  its reason: 190 at `5bcbd8854e` (123 `old-name`, 35 `new-name`,
  15 `old-identifier`, 10 `phrase`, 7 for every rule). An exception tied to a
  text that no longer appears fails the check. An exception for a whole path is
  never reported as unused, so `package.json` is excepted only on its generated
  lines: a name typed into one of its scripts is reported.

### Rename the product again

One edit to `brand/brand.json` renames everything that code, the CLI, the MCP
server, the manifests, the installer, the website and the documentation site
show. File names, pictures, Markdown prose and some translations cannot read a
JSON file; the steps below name each one.

1. Edit `brand/brand.json`, and add the outgoing short name to
   `compatibility.formerShortNames` (step 8).
2. Rename the files whose names carry a brand value:
   - the plugin icon named in `package.pluginIcon`;
   - `website/public/assets/<technical name>-icon.png` and
     `website/artwork/<technical name>-social-preview.png` (the website builds
     these names from the technical name);
   - the skill folder `.agents/skills/<skill name>/` and the `name:` line of its
     `SKILL.md`. Delete the old `.cursor-plugin/skills/<old skill name>/` folder;
     the generator writes only the new one.
3. Run `npm run metadata:generate`, then `npm run cursor-plugin:generate`.
4. Website (Python 3.12 or newer): run `python3 scripts/website.py sync`, then
   `python3 scripts/website.py translations extract`. Edit the palette in
   `website/public/assets/styles.css` and the Workers names in
   `website/wrangler.toml` by hand; `python3 scripts/website.py check` fails
   while either differs from the brand file.
5. Run `npm run docs:generate` (generated documentation tables quote messages
   that name the product) and `npm run licenses:generate` (the header line of
   `licenses/npm-dependencies.txt` uses the short name).
6. Run `npm run brand:check` and fix every finding, then run the checks in
   [Build and test results](#build-and-test-results).
7. By hand, because no generator can do it:
   - **Pictures that draw the name:** everything in `brand/assets/`, the plugin
     icon, `docs/assets/rebuild-rebrand-logo.png`, the favicon, the sharing
     cards, the showcase composites in `docs/assets/readme/` and
     `website/public/assets/` (`showcase-tabs/`, `case-thumbs/`), and
     `docs/assets/rea-showcases*.svg`. [brand/GUIDELINES.md](brand/GUIDELINES.md)
     describes how they are built. The scripts that drew them are not in this
     repository.
   - **Markdown text:** `README.md`, `INSTALL.md`, `docs/`, the skill text,
     `.github/` templates, and the 26 translated READMEs in `docs/readme/`.
   - **Translations whose grammar follows the sound of the name:** Korean
     particles, Malayalam case suffixes and Bengali endings written after
     `{{brand.short}}` in the website catalogs, and the name's suffixes in the
     Turkish README. The Turkish catalog already uses a form that fits any name.
   - **Fixed color tints** in `docs/.vitepress/theme/brand.css` and in the tables
     of `brand/GUIDELINES.md` were derived from the current palette. Check their
     contrast again if the colors change.
8. Saved Evidence: provider display names follow the short name, and they are
   part of Evidence identity. `src/domain/evidenceProviderName.ts` accepts a
   recorded provider name under any name in `compatibility.formerShortNames`
   (today `REA`). Add `R&R` there when you rename, or Evidence recorded by R&R
   stops loading.
9. Once R&R is published, a new package name, command, server key or skill name
   breaks existing installs the same way this rebrand does for REA users (see
   [Compatibility-sensitive changes](#compatibility-sensitive-changes)). An npm
   package cannot be renamed: a new name is a new package.

## What changed, by area

Counted with `git diff --name-status --no-renames a8cfec48ca c4b95b0537`: 1,570
path entries, where a renamed file counts once as removed and once as added
(1,544 files with rename detection). The CLI, MCP server and setup rows are
part of the 467 source files in the messages row.

| Area                   | Files                                                                                                                                                                                                      | What changed                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand source           | 11 new                                                                                                                                                                                                     | `brand/brand.json`, `brand/GUIDELINES.md` and 9 SVG logo files in `brand/assets/`.                                                                                                                                                                                                                                                                                                                                                  |
| Package and manifests  | 13 (1 new)                                                                                                                                                                                                 | The generated files listed under [Commands](#commands), with `src/generatedBrand.ts` new. `package.json` also gained the `brand:check` script, the brand generator in `metadata:generate` and `metadata:check`, and ships `brand/brand.json` and `scripts/lib/brand.mjs`.                                                                                                                                                           |
| CLI                    | 18 (`src/cli/`, `src/cli.ts`, `src/main/`)                                                                                                                                                                 | `--help` opens with `rebuild-rebrand@7.1.0 — Rebuild & Rebrand. Understand. Reimagine. Rebuild.` and the brand description; usage reads `rebuild-rebrand <command>`. Help text names the command through the brand. `--version` still prints the bare `7.1.0`, which the installer and the updater parse.                                                                                                                           |
| MCP server text        | 13 (`src/server/`, `src/mcpDoctor.ts`); tool descriptions in `src/contracts/` (38)                                                                                                                         | `serverInfo` is `name: rebuild-rebrand`, `title: Rebuild & Rebrand`. Instructions open "R&R provides software analysis tools …". Tool descriptions call Ghidra and IDA a "disassembler and decompiler", Hopper a "binary analysis app", JEB a "decompiler" and Rizin a "binary analysis framework". Tool names and schemas are unchanged.                                                                                           |
| Setup                  | 12 files with `Setup` in their name (`src/application/Setup*.ts`, `src/cli/setupCommands.ts`, `src/cli/interactiveSetup.ts`, …)                                                                            | The wizard opens with "Rebuild & Rebrand setup" and offers the "R&R analysis skill". It registers the server key `rebuild-rebrand` and the skill `rebuild-rebrand`. From a checkout it registers `node <checkout>/scripts/rea.mjs mcp`.                                                                                                                                                                                             |
| Messages, other source | 467 hand-edited files in `src/` (1 new)                                                                                                                                                                    | About 1,350 string and template literals read `BRAND` or `PRODUCT_IDENTITY` (1,161 by a reviewed TypeScript syntax-tree codemod, the rest by hand). About 110 provider display names say "R&R …". Links use the brand's repository and issues addresses. Log lines carry `application: rebuild-rebrand`. New helper `src/domain/evidenceProviderName.ts` lets the readers that compare a recorded provider name accept REA's names. |
| Tests                  | 535: 420 in `tests/`, 115 test and fixture files in `src/`                                                                                                                                                 | Expectations use the brand constants. 111 CLI golden files were recorded again. New `tests/boundary/filesystem/brandNames.test.ts` covers the brand check. Test titles in `tests/` keep upstream's wording so later merges stay small.                                                                                                                                                                                              |
| Scripts                | 97 in `scripts/` (6 new), not counting the website's Python scripts                                                                                                                                        | 91 scripts name the package, command, skill, plugin, registry and repository through `readBrand()`. New: `generate-brand.mjs`, `lib/brand.mjs`, the brand check, its allowlist and their type declarations.                                                                                                                                                                                                                         |
| Installer              | 1 (`install.sh`)                                                                                                                                                                                           | Names come from the generated block (`PRODUCT_NAME`, `PACKAGE`, `COMMAND`, `REPOSITORY`). Release tags are expected as `rebuild-rebrand-<version>`. `REA_VERSION` still selects a version.                                                                                                                                                                                                                                          |
| GitHub files           | 9 (`.github/`)                                                                                                                                                                                             | Five issue forms and the pull request template (text). `ci.yml` and `real-android-metadata.yml` no longer name the product or the old skill folder. `website-pages.yml` now runs only by hand, asks for the word `publish`, refuses to run outside the repository the brand file names, and publishes to GitHub Pages only unless told otherwise.                                                                                   |
| Documentation          | 193 Markdown files in `docs/`, 8 root Markdown files (`INSTALL.md` new), 4 site files in `docs/.vitepress/`                                                                                                | README rewritten; INSTALL.md added for the source install; policy files renamed; guides renamed with protocol strings, versions and upstream links left as they are; documentation site title, navigation, logo and palette from the brand, served under `/rebuild-rebrand/`.                                                                                                                                                       |
| Agent skills           | 46 paths: 10 files moved from `reverse-engineer-anything/` to `rebuild-rebrand/` in each of `.agents/skills/` and `.cursor-plugin/skills/`, 6 contributor skills                                           | The skill is named `rebuild-rebrand`, with a description that drops the old phrase and stays precise about when to use it. `metadata.version` is unchanged. Contributor skills keep their `rea-*` folder names; only their text changed.                                                                                                                                                                                            |
| Website                | 81, not counting catalogs and images: 29 page paths (26 pages, 3 of them on renamed routes), 13 Python scripts (1 new), 10 browser and Node tests (1 removed), 4 templates, 11 evidence records, 14 others | Names, addresses and commands are `{{brand.*}}` tokens. The theme uses the brand palette with dark as the default. Every page installs from source. Upstream's Discord, X and promotion links are gone. Three routes were renamed. The Workers configuration is renamed and nothing is deployed.                                                                                                                                    |
| Translations           | 28 catalog files (26 `messages.po`, `messages.pot`, `website/locales/README.md`) and 26 READMEs                                                                                                            | All 26 catalogs are complete: 2,043 of 2,043 messages each, 4,446 of them translated new for the rebrand. Obsolete entries were removed. Each translated README was rewritten from the English one. All of it is machine-assisted and waits for native review.                                                                                                                                                                      |
| Visual assets          | 48 image files (34 redrawn in place, 7 added, 7 removed; 3 of the add and remove pairs are renames), plus the 9 SVGs in `brand/assets/`                                                                    | Monogram, logo lockups, plugin icon, README logo, favicon, sharing card, showcase composites, figures and artwork in the new palette. Upstream's logo images were removed.                                                                                                                                                                                                                                                          |
| Other                  | 3                                                                                                                                                                                                          | `turbo.json`, `examples/github-actions/rea-analysis.yml` (generated), `assets/README.md`.                                                                                                                                                                                                                                                                                                                                           |

### Changes after `c4b95b0537`

The table above counts the tree at `c4b95b0537`. Merged into `rebrand` since
then:

- **Records:** this file, [UPSTREAM.md](UPSTREAM.md), and
  [brand/README.md](brand/README.md) (the guide to the brand folder that the
  brand file's own comment points to), linked from `README.md`,
  `docs/README.md` and all 26 translated READMEs.
- **The rebrand engineer's last fixture work:** setup, installer, launcher,
  TOML and Hermes fixtures in the built test group; `.github/CODEOWNERS`
  generated from the brand's repository owner; brand-check exceptions for the
  website regions that `website.py sync` writes; `docs/user-visible-errors.csv`
  and the header of `licenses/npm-dependencies.txt` regenerated.
- **Fixes for the code review's findings** (9 commits, 72 files, +1,057 / −175;
  each fix has a test):

| Finding                                                       | What changed                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `update` could install an unpublished package over a checkout | `rebuild-rebrand update` first checks whether it runs from a source checkout (a `.git` entry in the real package folder, following an `npm link` symlink). If so it stops before contacting any registry, exits 1 with reason `source-checkout`, and names `git pull`, then `npm run build:cached`. The package-update verifier's fixture registry serves the brand's package name and aborts rather than forwarding any request for it to the public registry. |
| Saved REA Evidence for JavaScript applications was refused    | `JavaScriptApplicationEvidenceGraph.ts` keeps provider id and version exact and checks the name with `isRecordedProviderName`, which reads `compatibility.formerShortNames`. Evidence that REA 7.1.0 recorded traces with `trace-application-feature` again.                                                                                                                                                                                                    |
| Package verification expected the old registry name           | `scripts/verify-package-pack.mjs` compares `mcpName` with the brand's registry name.                                                                                                                                                                                                                                                                                                                                                                            |
| Verifiers expected old names and text                         | The native-agent, CommandCode and OpenCode client verifiers build their patterns from the escaped server key and call hyphenated tool names by bracket access. The Ghidra Xtensa and RISC-V, Hopper, ESP image, agentenv, Android and Electron verifiers build their expected text from the brand, so their negative checks can fail again. Two workflows read the package folder from `npm pack`'s own report.                                                 |
| Release scripts built `rea-agents-<version>` tags             | The release attempt, recovery, checkpoint and notes scripts build `rebuild-rebrand-<version>` and the `--save-exact rebuild-rebrand@` pin pattern from the brand.                                                                                                                                                                                                                                                                                               |
| Brand check blind spots                                       | New `old-identifier` rule for `upstream.identifiers`, reading code, tests, scripts, workflows and examples; the `old-name` rule also reads regular expressions; whole-file exceptions narrowed to generated lines and files (see [Commands](#commands)).                                                                                                                                                                                                        |
| `server.json` description over 100 characters                 | New `registryDescription` (95 characters) feeds `server.json`; the brand reader refuses more than 100.                                                                                                                                                                                                                                                                                                                                                          |
| An edited CLI message used a banned word                      | The argument-error message now ends "then run the command again."; 7 CLI golden files were recorded again.                                                                                                                                                                                                                                                                                                                                                      |
| Plugin launcher crashed on a broken brand file                | It prints one line, "`rebuild-rebrand plugin cannot read its brand file (<reason>); reinstall the plugin.`", and exits 1.                                                                                                                                                                                                                                                                                                                                       |
| Brand values could break the installer                        | The brand reader refuses `"`, `$`, a backtick, a backslash or a line break in the full and short names, and the generator writes the installer block with a replacer function, so `$&` is never expanded.                                                                                                                                                                                                                                                       |
| Guards the rename weakened                                    | The stale tool-count rule recognizes the current and former short names and `R&amp;R`; the CLI text guard covers `src/mcpDoctor.ts` and `src/main/mcpHttpArguments.ts` again, with one allowed usage constant each; the Cursor plugin test's boundary case uses the brand's package name; the generator's check mode reports a read error as itself.                                                                                                            |
| Less room for long tool names                                 | `src/contracts/clientToolNames.test.ts` keeps every `mcp__rebuild-rebrand__<tool>` within 64 characters.                                                                                                                                                                                                                                                                                                                                                        |

The log field stays `application: rebuild-rebrand` by decision, and shell
completion stays registered for `rebuild-rebrand` only; both are in the next
table.

## Compatibility-sensitive changes

These are the changes an existing REA user notices beyond wording.

| What                            | REA                                                                                                                                    | Rebuild & Rebrand                                                                                                                                                                 | What it means for an existing user                                                                                                                                                                                                                                                                                                                                     |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| npm package                     | `rea-agents`                                                                                                                           | `rebuild-rebrand` (not published)                                                                                                                                                 | `npx rea-agents …` and `npm install -g rea-agents` still install REA. R&R installs from source until its package is published.                                                                                                                                                                                                                                         |
| Primary CLI command             | `rea` (also `rea-agents`)                                                                                                              | `rebuild-rebrand`; `rea` and `rea-agents` stay as aliases of the same entry file                                                                                                  | Scripts that call `rea …` keep working with whichever package owns that command on `PATH`. `rebuild-rebrand completions` registers shell completion for `rebuild-rebrand` only, so `rea <Tab>` no longer completes.                                                                                                                                                    |
| CLI header                      | `rea@7.1.0 — Reverse engineer anything from your terminal or agent.`                                                                   | `rebuild-rebrand@7.1.0 — Rebuild & Rebrand. Understand. Reimagine. Rebuild.`                                                                                                      | Anything that parses `--help` must expect the new first line. `--version` output is unchanged.                                                                                                                                                                                                                                                                         |
| MCP server key                  | `rea`                                                                                                                                  | `rebuild-rebrand`                                                                                                                                                                 | A new registration sits beside an existing `rea` one instead of replacing it. With both registered, an agent sees every tool twice.                                                                                                                                                                                                                                    |
| Tool names as clients show them | `mcp__rea__<tool>`                                                                                                                     | `mcp__rebuild-rebrand__<tool>`                                                                                                                                                    | Permission lists, hooks and saved prompts that name `mcp__rea__…` need the new prefix. The part after the prefix is unchanged. Some clients may rewrite the hyphen in the key; this was not checked against real clients. The prefix is 22 characters instead of 10; a test keeps every prefixed name within the 64 characters some clients allow (the longest is 62). |
| MCP `serverInfo`                | `name: rea`                                                                                                                            | `name: rebuild-rebrand`, `title: Rebuild & Rebrand`                                                                                                                               | Clients that display or filter by server name show the new one.                                                                                                                                                                                                                                                                                                        |
| MCP Registry name               | `io.github.morluto/rea`                                                                                                                | `io.github.BusinessBuilders/rebuild-rebrand` (no entry yet)                                                                                                                       | A registry search for REA does not find R&R. `server.json` takes its description from `registryDescription`. The key `io.github.morluto/rea` in each tool's `_meta` is unchanged.                                                                                                                                                                                      |
| Skill                           | `reverse-engineer-anything`                                                                                                            | `rebuild-rebrand`                                                                                                                                                                 | Setup installs R&R's skill under the new name, in its own folder. REA's skill is a different folder.                                                                                                                                                                                                                                                                   |
| Plugins and marketplaces        | `rea` (Codex display name `REA`), icon `assets/rea-plugin.png`                                                                         | `rebuild-rebrand` (display name `Rebuild & Rebrand`), icon `assets/rebuild-rebrand-plugin.png`                                                                                    | An installed `rea` plugin is a different plugin; adding R&R's installs a second one. The Claude Code and Codex marketplace entries install `rebuild-rebrand@7.1.0` from npm, so they work only after the package is published.                                                                                                                                         |
| Release tags and installer      | tags `rea-agents-<version>`; `install.sh` reads the latest release of `morluto/rea`                                                    | tags `rebuild-rebrand-<version>`; `install.sh` reads the latest release of `BusinessBuilders/rebuild-rebrand`                                                                     | The release scripts use the same prefix. The installer cannot work until that repository, a release and the npm package exist, and the first release needs a `rebuild-rebrand-7.1.0` tag on the base commit.                                                                                                                                                           |
| Log field                       | `application: rea`                                                                                                                     | `application: rebuild-rebrand` (kept as the technical name on purpose)                                                                                                            | A log pipeline that filters on `application=rea` stops matching R&R's logs, with no error. Filter on `application=rebuild-rebrand`.                                                                                                                                                                                                                                    |
| `update` from a source checkout | `rea update` on a checkout linked with `npm link` treats it as a global npm installation and asks the npm registry for `rea-agents`    | `rebuild-rebrand update` refuses before contacting any registry (exit 1, reason `source-checkout`) and names `git pull`, then `npm run build:cached`                              | Update a checkout with git and a rebuild; `update` is for global installations of the published package.                                                                                                                                                                                                                                                               |
| Provider names in Evidence      | "REA …"                                                                                                                                | "R&R …"                                                                                                                                                                           | Readers that compare a recorded provider name accept the same provider under a former short name (`compatibility.formerShortNames`), so saved REA Evidence loads, JavaScript application Evidence included. Provider id and version must still match exactly.                                                                                                          |
| Website                         | https://rea.tools; `/guides/what-is-reverse-engineering/`, `/guides/reverse-engineering-with-ai/`, `/blog/reverse-engineering-models/` | https://businessbuilders.github.io/rebuild-rebrand/ (not deployed); `/guides/what-is-software-analysis/`, `/guides/software-analysis-with-ai/`, `/blog/software-analysis-models/` | Nothing was ever published at the new address, so no redirects are needed. Links to rea.tools keep reaching upstream's site. Six section anchors were renamed (for example `#what-is-re` is now `#how-it-works`).                                                                                                                                                      |
| Documentation site path         | `/rea/` (https://morluto.github.io/rea/)                                                                                               | `/rebuild-rebrand/`                                                                                                                                                               | If the website and the documentation are both published to GitHub Pages from this repository, they claim the same address. Choose a separate address for one of them first.                                                                                                                                                                                            |

### Using R&R next to an existing REA install

Both can be registered with the same agent, because their MCP server keys and
skills differ. The code review checked this in a temporary home folder: R&R's
setup added `rebuild-rebrand` beside an existing `rea` entry for Cursor and
Codex, left REA's entry, backup and skill byte-for-byte unchanged, and R&R's
uninstall removed only what R&R had added. They share three things, because R&R
keeps REA's compatibility identifiers
([INSTALL.md](INSTALL.md#if-you-also-use-rea) gives the details):

- **Commands.** Both packages provide `rea` and `rea-agents`, so only one can
  own those names on `PATH`. If REA is installed globally and `npm link` reports
  that a command already exists, run R&R with `node scripts/rea.mjs`, or remove
  the global REA package first. For the same reason, a global install of one
  package fails while the other is installed globally.
- **Settings.** Both read the same `REA_*` variables and the same `rea.json`.
- **Caches.** Both use the same cache and state folders, such as `~/.rea`.
  `rebuild-rebrand uninstall --purge-data` deletes them, so it also clears REA's
  caches.

## Identifiers kept on purpose

These protocol, storage and integration identifiers keep upstream's spelling.
Changing them would break existing configuration, saved Evidence, bridges or
third-party integrations.

| Kept                                      | Examples                                                                                                                                                                                                                                                                                                                             | Why                                                                                                              |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------- |
| Environment variables                     | every `REA_*` name: the same 662 distinct `REA_…` names appear in both trees                                                                                                                                                                                                                                                         | Shell profiles, CI jobs and agent configurations already set them.                                               |
| Settings file and folders                 | `rea.json`, `~/.rea`, `.rea-*` temporary folders, `/opt/rea`, the `.rea.backup` suffix                                                                                                                                                                                                                                               | Existing settings, caches and backups stay where R&R looks for them.                                             |
| Provider ids, Evidence kinds, schemas     | `"rea.analysis"`, `"rea-cdp-browser"`, `"rea:unknown"`, the predicate type `rea.reverse-engineering.command-observation`, `rea://evidence/` addresses, the CycloneDX property prefix `rea:`, the key `io.github.morluto/rea` in each tool's `_meta`                                                                                  | Saved Evidence bundles and exported SBOMs keep their meaning, and readers written for REA's output keep working. |
| MCP tool names and schemas                | `analyze_function` and the other 288                                                                                                                                                                                                                                                                                                 | Agent prompts, permission lists and integrations name them.                                                      |
| Bridges and native code                   | everything in `bridge/` and `native/` (0 files changed): `ReaGhidraBridge.java`, `rea_bridge.py`, `ReaNativeUI.swift`, `rea-windows-x64.node`                                                                                                                                                                                        | Compiled or checked by digest, and they cannot be rebuilt or tested here. Messages they print still say REA.     |
| CLI entry file and aliases                | `scripts/rea.mjs`; the `rea` and `rea-agents` commands                                                                                                                                                                                                                                                                               | The `bin` entries point at it, and scripts that call `rea` keep working.                                         |
| Strings the other side reads              | the desktop reader line marker `REA `, the Ghidra bridge's "setting rejected" marker, the Ghidra and Hopper bridge names, the mitmproxy decoder name, `%LOCALAPPDATA%\REA\CutterBridge`, verifier data strings                                                                                                                       | Changing one side of a protocol breaks the other.                                                                |
| Windows portable launchers                | `rea.cmd`, `rea.ps1`                                                                                                                                                                                                                                                                                                                 | Renaming them changes what Windows users type, and it cannot be tested here.                                     |
| Website storage keys and classes          | browser storage `rea-theme`, `rea-language`; CSS classes `rea-queries`, `rea-query-pair`                                                                                                                                                                                                                                             | Visitors keep their saved theme and language; class names are internal.                                          |
| Other names that code or automation reads | the DSH entry id `rea-mcp`, the label `rea:release-notes-finalized`, lint rule names `rea/…`, the `$rea` key in JSON Lines output, `version_scope: "rea-ida-adapter"`, the installer's `REA_VERSION`                                                                                                                                 | Read by code, tools or automation.                                                                               |
| Internal identifiers and file names       | `InstalledReaPackage`, `Rea…` class names, `rea-*` test fixtures, `src/application/reverse/ReverseEngineeringService.ts`, `docs/rea-guide.md`, `docs/reference/rea-limit-inventory.md`, `docs/reverse-engineering-tools.md`, `.agents/skills/rea-*`, `docs/assets/rea-*`, `website/public/assets/figures/rea-investigation-flow.svg` | Nobody reads them in the product, and renaming them would make every later upstream merge conflict.              |
| Upstream history                          | `CHANGELOG.md` entries written before the base commit, `docs/releases/*.json`, links to upstream issues, pull requests, commits and CI runs, `docs/migrations/migration-6.2.md`                                                                                                                                                      | Historical records point at where the work happened.                                                             |

`LICENSE`, `licenses/` and `third_party/` are unchanged.

## Where "reverse engineer" still appears

The project rules keep the phrase out of everything a person reads, with listed
exceptions. Measured on tracked text files at `c4b95b0537` with
`git grep -I -i -c -E "reverse[- _]?engineer" c4b95b0537`: 559 matching lines
in 74 files, plus one sentence in `DISCLAIMER.md` that a line-by-line search
misses because it spans two lines. 25 tracked file paths contain the phrase in
their name: `docs/reverse-engineering-tools.md` and 24 source and test files.

| Where                                                                                                        | Lines (files) | Why it stays                                                                                                                                                                                                      |
| ------------------------------------------------------------------------------------------------------------ | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Code identifiers and module paths in `src/`                                                                  | 123 (21)      | Not read in the product (`ReverseEngineeringService`, `src/domain/reverseEngineering.ts`); renaming them conflicts every upstream merge.                                                                          |
| The same identifiers in `tests/`                                                                             | 357 (33)      | Same reason.                                                                                                                                                                                                      |
| Build and test configuration that lists those paths                                                          | 38 (5)        | `stryker.config.mjs` 12, `scripts/ci/scopes.mjs` 9, `vitest.reverse-tools.config.ts` 8, `tsconfig.reverse-tools-mutation.json` 8, `scripts/verify/baselines/resource-constraint-constructor.json` 1.              |
| Links to `docs/reverse-engineering-tools.md` and its route                                                   | 7 (7)         | A file path. The visible link text reads "analysis tool integrations". `INSTALL.md`, `docs/README.md`, `supported-targets.md`, `process-capture.md`, `documentation.ts`, the skill reference and its Cursor copy. |
| The Evidence predicate type `rea.reverse-engineering.command-observation`                                    | 2 (2)         | A schema id recorded in saved Evidence. Its two files also hold identifiers and are counted in the rows above; its lines are not.                                                                                 |
| `DISCLAIMER.md`, the legal sentence that the activity "may be restricted in your jurisdiction"               | 1 sentence    | Licenses and laws use this exact term, and readers must recognize it in their own agreements.                                                                                                                     |
| `CHANGELOG.md` history entries                                                                               | 10 (1)        | A historical record; past release notes are not rewritten.                                                                                                                                                        |
| Release contribution records, `docs/releases/*.contributions.json`                                           | 16 (4)        | Same reason.                                                                                                                                                                                                      |
| A third-party address in a link test, `scripts/test-website-links.py`                                        | 1 (1)         | `https://github.com/topics/reverse-engineering`, a page this project does not own.                                                                                                                                |
| A simulated user's request in a model evaluation, `tests/evaluation/model-evals/AgentEvaluationScenarios.ts` | 1 (1)         | It stands for what people type to an agent, not for product wording.                                                                                                                                              |
| The brand check's exception list, `scripts/verify/brand-names.allowlist.json`                                | 4 (1)         | It quotes the texts above.                                                                                                                                                                                        |
| `REBRANDING.md` and `UPSTREAM.md`                                                                            | not counted   | They name the upstream tagline and the old skill name to document what changed.                                                                                                                                   |

The phrase does not appear in the website, the translation catalogs, the
translated READMEs, or the text of `README.md` and the guides. Code
identifiers, configuration paths and link targets account for 525 of the 559
lines. Since `c4b95b0537`, `brand/brand.json` also names the upstream skill
`reverse-engineer-anything` in `upstream.identifiers`, so the brand check can
find leftovers of it.

## Visual identity

[brand/GUIDELINES.md](brand/GUIDELINES.md) is the reference: the mark and how it
is built, which file to use where, clear space and minimum sizes, the color
roles with a contrast table, type, and rules for showcase images.

- **Mark:** a geometric R&R monogram. The two Rs are `#F5F5F5` and the ampersand
  is the accent blue `#4F8CFF`, the only blue in any logo. It is drawn as
  outlines, so no font is needed to show it.
- **Wordmark:** "Rebuild & Rebrand" in Geist SemiBold, converted to outlines.
  Pages use the Geist stack and fall back to the system font; Geist is not
  bundled.
- **Files:** `brand/assets/` holds the monogram (clear, on a dark tile, and an
  ink version for light surfaces), horizontal and stacked lockups, a name-only
  stacked logo and the sharing card. Exports: `assets/rebuild-rebrand-plugin.png`
  (1254 × 1254), `docs/assets/rebuild-rebrand-logo.png` (1024 × 1024),
  `website/public/assets/rebuild-rebrand-icon.png` (192 × 192) and
  `website/artwork/rebuild-rebrand-social-preview.png` (1200 × 630).
- **Replaced:** every image that showed REA's name, pixel logo or old tagline,
  including the seven README showcase composites, the website's showcase tabs
  and thumbnails, the figures and the sharing artwork.
- **Kept:** real screenshots (the Hopper capture), the design-pattern diagrams,
  the contributors' avatars, and the home page's pixel-art illustrations, which
  show no brand.
- **Default theme:** dark, on the brand palette, for both the website and the
  documentation site. Both keep a light theme that meets WCAG AA contrast.

## Build and test results

> **To be updated after the final verification run.** The rebrand column holds the latest numbers available on 2026-12-19; each cell names the run it comes from.

Environment for every run on this page: Linux, Node.js 24.22.3, git 2.34.1,
Python 3.10.12 (the website checks ran in a Python 3.12 virtual environment).

| Check                                                                   | Upstream baseline at `a8cfec48ca`                                                       | Rebrand                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ----------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `npm run build`                                                         | exit 0, 11 s                                                                            | `npm run build:cached` exit 0 at `5bcbd8854e`, every task served from the Turborepo cache (my run). The fixes report: `npm run compile` and `npm run build:cached` exit 0 at `378c242c03`.                                                                                                                                                                                                                                                                                     |
| `npm run test:fast`                                                     | 2,111 files; 42,115 tests: 42,085 passed, 5 failed, 25 skipped; 8 min 45 s              | 2,113 files; 42,133 tests: 42,104 passed, 4 failed, 25 skipped; 578.89 s. This is the rebrand engineer's run on `rr/fixes` at `378c242c03`, now merged into `rebrand` at `5bcbd8854e` (fixes report). The 4 failures are 4 of the baseline's 5 environmental failures; the fifth, a 30-second timeout, passed. The 2 extra files and 18 extra tests are tests the rebrand added. An earlier run on `rr/engineer`, before commit `f188c7a5b2`, had 42,079 passed and 11 failed. |
| The four fast-group files that had failed for rebrand reasons           | not applicable                                                                          | `npm run test:local --` with `cliTextGuard`, `releaseConfiguration`, `cursorPlugin` and `readmeConsistency` at `5bcbd8854e`: 4 files, 61 tests, all passed (my run).                                                                                                                                                                                                                                                                                                           |
| `npm run test:built`                                                    | 2,343 files; 25,222 tests: 24,756 passed, 61 failed (8 files), 405 skipped; 96 min 56 s | Not yet run in full. Latest partial run (fixes report, 41 built files at `378c242c03`): 1,356 passed, 55 failed. 34 of the failures are `ciChangeScope.test.ts`, which needs git 2.38 or newer and passes under git 2.56 (566 of 566). The other 21 also fail before the fixes: `ciVerifiedPackage.test.ts` (16) and `releaseProposal.test.ts` (4) copy scripts into a folder without `brand/brand.json`, and one `releaseNotes.test.ts` fixture names the plugin `rea`.       |
| MCP server over stdio: `initialize` and `tools/list`                    | `{name: "rea", version: "7.1.0"}`; 289 tools                                            | `{name: "rebuild-rebrand", title: "Rebuild & Rebrand", version: "7.1.0"}`; 289 tools; the sorted tool names are identical to upstream's (same SHA-256). Run at `c4b95b0537` (my run).                                                                                                                                                                                                                                                                                          |
| CLI commands listed by `node scripts/rea.mjs --help`                    | 233                                                                                     | 233, the same list. Run at `c4b95b0537` (my run).                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `npm run typecheck`, `format:check`, `knip`, `metadata:check`           | not run                                                                                 | All pass at `378c242c03` (fixes report).                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `npm run lint`                                                          | not run                                                                                 | Exit 0 at `378c242c03` through git 2.56 (fixes report): "Lint: 9571 files, 0 errors". Its last step, `npm run brand:check`, at `5bcbd8854e`: "Brand check passed for 11005 files." (my run).                                                                                                                                                                                                                                                                                   |
| `npm run docs:build` and `node scripts/verify-documentation-routes.mjs` | not run                                                                                 | Pass on `rr/records2` (`5bcbd8854e` plus these documentation edits): "build complete in 13.13s."; routes `{"ok":true,"published_routes":67,"html_pages":200,…}` (my run).                                                                                                                                                                                                                                                                                                      |
| `npm run docs:check`                                                    | not run                                                                                 | Exit 0 at `5bcbd8854e`: 6 of 6 tasks, README test 8 of 8 (my run).                                                                                                                                                                                                                                                                                                                                                                                                             |
| `python3 scripts/website.py check`                                      | not run                                                                                 | Exit 0 at `c4b95b0537`: 652 HTML pages, 648 indexable; Python suites of 233, 39, 75, 24 and 33 tests pass; Node 46 of 46. Browser tests: 85 of 85 (website engineer's runs).                                                                                                                                                                                                                                                                                                   |
| `python3 scripts/website.py translations check --strict`                | not run                                                                                 | 26 languages, each 2,043 of 2,043 translated (website engineer's run at `c4b95b0537`).                                                                                                                                                                                                                                                                                                                                                                                         |

### Known environmental failures

The baseline failures come from this machine, not from REA or the rebrand. The
logs show the causes:

| Test file                                                                                                                                        | Failed tests | Cause                                                                                                 |
| ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------ | ----------------------------------------------------------------------------------------------------- |
| `src/desktop/ExportedAppPython.test.ts` (fast)                                                                                                   | 3            | Python 3.10: `sqlite3.Connection.setlimit` (added in 3.11); `binascii.a2b_base64()` keyword arguments |
| `src/javascript/analysis/JavaScriptSourceAnalysisCache.test.ts` (fast)                                                                           | 1            | a memory-budget assertion that fails the same way on the untouched upstream tree on this machine      |
| `src/browser/PlaywrightElectronActiveProvider.test.ts` (fast)                                                                                    | 1            | timed out after 30 s; it passed in the engineer's rebrand run                                         |
| `tests/boundary/filesystem/ciChangeScope.test.ts` (built)                                                                                        | 34           | git 2.34 rejects the `-z` switch these tests use                                                      |
| `tests/boundary/filesystem/newComments.test.ts` (built)                                                                                          | 7            | same git version                                                                                      |
| `tests/boundary/filesystem/verifierFileSnapshots.test.ts` (built)                                                                                | 1            | git 2.34 rejects `--format=%(objectmode) %(path)`                                                     |
| `tests/boundary/providers/desktopTaskPython.test.ts` (built)                                                                                     | 8            | Python 3.10: no `add_note` on exceptions (added in 3.11)                                              |
| `tests/boundary/providers/desktopExportSqliteMetadata.test.ts`, `desktopExportSqliteEncoding.test.ts`, `desktopSqliteViewBudget.test.ts` (built) | 4, 3, 3      | Python 3.10: `sqlite3.Connection.setlimit`                                                            |
| `tests/boundary/process/processCaptureNormalization.test.ts` (built)                                                                             | 1            | a process state check that depends on timing (`unverifiable` where `quiesced` was expected)           |

### How to run the checks

Run from the repository root with the Node.js version in `.nvmrc`:

```bash
npm ci --include=dev
npm run build
npm run test:fast
npm run test:built
npm run typecheck
npm run lint
npm run format:check
npm run knip
npm run metadata:check
npm run docs:build
npm run docs:check
python3 scripts/website.py translations check --strict
python3 scripts/website.py check
```

The website commands need Python 3.12 or newer and the tools listed in
[website/README.md](website/README.md).

## Remaining compatibility issues and unfinished items

### Owner actions

- **Register the npm name `rebuild-rebrand` for Business Builders** before the
  repository or website is public. `https://registry.npmjs.org/rebuild-rebrand`
  returned 404 on 2026-12-19. Until the package exists, `npx rebuild-rebrand …`,
  the root `mcp.json` (it launches `npx -y rebuild-rebrand@7.1.0 mcp`), the
  Claude Code and Codex marketplace entries (they install
  `rebuild-rebrand@7.1.0` from npm), `install.sh`, and the default Dockerfile of
  exported environment bundles (it installs `rebuild-rebrand@<version>` from
  npm) all name a package nobody has published, so whoever registers the name
  first decides what they run. `rebuild-rebrand update` no longer reaches the
  registry from a source checkout. The source install in
  [INSTALL.md](INSTALL.md) is the working path.
- **Create the GitHub repository.**
  `https://github.com/BusinessBuilders/rebuild-rebrand` returned 404 on
  2026-12-19. Every repository, issue, release and security-advisory link in the
  CLI, the documentation and the website waits for it, and so does the website
  link that setup shows every new user as the next step.
  [SECURITY.md](SECURITY.md) sends reports to GitHub private vulnerability
  reporting, and the issue template configuration links to Discussions: turn
  both on when the repository is created, or remove the Discussions link.
- **Publish the website and the documentation at separate addresses.** Both
  currently build for `/rebuild-rebrand/` on GitHub Pages. Publishing uses
  `.github/workflows/website-pages.yml`, started by hand; the Cloudflare address
  comes from the repository variable `CLOUDFLARE_SITE_URL`, and the upstream
  custom-domain route was removed from `website/wrangler.toml`.
- **Tag the base commit `rebuild-rebrand-7.1.0`** before the first release. The
  release scripts compare against that tag; the repository holds only
  upstream's `rea-agents-*` tags ([releasing guide](docs/development/releasing.md)).
- **Decide release automation.** `.github/workflows/release.yml` still runs
  only in `morluto/rea`, so nothing can be published by accident.

### Not verified here

- **Real clients:** Pi, Hermes, OpenCode, CommandCode and the other agent
  clients. In particular, whether each client keeps the hyphen in
  `mcp__rebuild-rebrand__…` tool names.
- **Real tools and platforms:** Ghidra, IDA, Hopper, JEB, the ESP, agentenv,
  Android and Electron lanes, Windows and macOS. The verifier scripts fixed
  after the code review were checked by syntax, type check, lint and unit tests
  only.
- **The two edited workflows** (`real-client-registration.yml`,
  `real-recorded-crash.yml`) and `npm run verify:package`, which needs `npm ci`
  from the public registry into a second `node_modules`.
- **The built test group in full:** 21 known fixture failures (above) wait for
  the rebrand engineer's report.

### Open work and known limits

- **The Windows native module is upstream's.** `native/` and the compiled bridge
  parts are unchanged from REA. Building a new Windows module needs upstream's
  release process on Windows, which was not available here.
- **Translations are machine-assisted.** All 26 website catalogs and 26 READMEs
  need native-speaker review before a public launch. Look first at: the Korean,
  Malayalam and Bengali grammar attached to the name; the Turkish
  `{{brand.short}} aracı` construction and the README's suffix reading of R&R;
  Japanese spacing around the name; the agent term in Persian (website and
  README differ); and arrows on right-to-left pages, where 26 Arabic messages
  (27 arrows) and 30 Persian messages (31 arrows) point backward. The two lines
  that link this file and [UPSTREAM.md](UPSTREAM.md) from each translated README
  were added the same way.
- **Translated READMEs link to the English website pages.** The documentation
  check now understands localized links under the brand's address, so each
  README could link to its own language edition.
- **Assets to decide on:** the paper-boat hero files
  (`website/public/assets/hero/`, about 1.3 MB) and `docs/assets/discord.svg`,
  `x.svg` and `x-dark.svg` are no longer referenced; the home page's pixel art is
  cyan, not the brand blue; the cropped screenshots inside the showcase
  composites keep the old site's colors; `case-thumbs/rl.jpg` is a redraw, not a
  capture.
- **Kept on purpose:** `rebuild-rebrand completions` registers shell
  completion for `rebuild-rebrand` only, so `rea <Tab>` does not complete. R&R
  and REA both declare the `rea` and `rea-agents` commands, so a global install
  of one fails while the other is installed globally. Log lines carry
  `application: rebuild-rebrand`, not `rea`.
