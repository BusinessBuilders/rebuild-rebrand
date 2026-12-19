# Upstream project: REA

Rebuild & Rebrand (R&R) is an independent distribution built from
[REA](https://github.com/morluto/rea). This file records where R&R comes from,
where REA's own project lives, and how to bring REA's later changes into this
repository. For what the rebrand changed, read [REBRANDING.md](REBRANDING.md).

## The original project

| Item                | Value                                                                                                                                              |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Name                | REA                                                                                                                                                |
| Repository          | https://github.com/morluto/rea                                                                                                                     |
| Author              | [morluto](https://github.com/morluto)                                                                                                              |
| License             | MIT, `Copyright (c) 2026 morluto`, kept unchanged in [LICENSE](LICENSE)                                                                            |
| Base commit         | [`a8cfec48ca3761c1a8f73f336d2f784d07032c6e`](https://github.com/morluto/rea/commit/a8cfec48ca3761c1a8f73f336d2f784d07032c6e) on `main`, 2026-12-19 |
| Version at the base | 7.1.0, as `package.json` and `.release-please-manifest.json` record it at that commit                                                              |
| npm package         | `rea-agents`                                                                                                                                       |

`brand/brand.json` keeps the same record in its `upstream` block.

Upstream makes releases from `release/<version>` branches. Its 7.2.0 release
(tag `rea-agents-7.2.0`, published 2026-12-17) was cut from `release/7.2.0`,
which is not an ancestor of the base commit, and `main` still recorded 7.1.0 at
the base. So the base is a point on upstream's `main` branch, labelled with the
version `main` recorded, not a published release.

## How R&R relates to REA

- R&R is an independent distribution built from REA's source code. It is
  maintained by [Business Builders](https://github.com/BusinessBuilders) and is
  not affiliated with or endorsed by the REA project.
- The analysis engine, tools, providers and integrations are REA's. The rebrand
  changed the presentation (name, wording, documentation, website, images) and
  kept the identifiers existing installs depend on. [REBRANDING.md](REBRANDING.md)
  lists both.
- REA's history stays in this repository: the git history up to the base
  commit, the [CHANGELOG.md](CHANGELOG.md) entries written before it, the
  release records in `docs/releases/`, and the links in the documentation to
  upstream issues, pull requests, commits and CI runs.
- `LICENSE`, `licenses/` and `third_party/` are upstream's files, unchanged.

## Where REA lives

| What                             | Where                                                                                 |
| -------------------------------- | ------------------------------------------------------------------------------------- |
| Source, issues and pull requests | https://github.com/morluto/rea                                                        |
| Releases                         | https://github.com/morluto/rea/releases (tags `rea-agents-<version>`)                 |
| npm package                      | [`rea-agents`](https://www.npmjs.com/package/rea-agents)                              |
| Website                          | https://rea.tools                                                                     |
| Documentation site               | https://morluto.github.io/rea/                                                        |
| Community                        | [Discord](https://discord.gg/GkcryMnJDM) and [@reatools on X](https://x.com/reatools) |

Each address above resolved on 2026-12-19 (the npm package through the npm
registry, because the npm website refuses scripted requests). If a problem also
affects REA, report it to REA as well, through its own repository;
[SECURITY.md](SECURITY.md) says the same for vulnerabilities.

## Credit

R&R exists because of morluto and everyone who built, tested and improved REA.

- REA's contributors are listed at
  https://github.com/morluto/rea/graphs/contributors. The README shows their
  avatars, and the website's contributors page lists the 608 people in
  upstream's contributor snapshot.
- The showcase reconstructions credit N0zoM1z0's repositories, and N0zoM1z0's
  two blog essays on the website keep their byline, with a note that they were
  adapted.
- The release contribution records in `docs/releases/` keep upstream's credits
  as written.

## Bring in REA's later changes

### Before you start

- **Merge often.** REA moves fast: 8,035 commits reached upstream's `main` in
  the 30 days before the base commit, and `CHANGELOG.md` alone changed 1,062
  times in that period. Small, frequent merges are far easier than one large
  one.
- **Tools:** Git 2.38 or newer (for the conflict preview below), the Node.js
  version in `.nvmrc`, and Python 3.12 or newer for the website scripts.
- **Branches:** `rebrand` is R&R's integration branch. Merge upstream into a
  separate branch made from it, and merge that branch into `rebrand` only after
  the checks pass.

### 1. Add the upstream remote (once per clone)

```bash
git remote add upstream https://github.com/morluto/rea.git
git remote set-url --push upstream DISABLED-no-push-to-upstream
```

The second line makes an accidental push to REA fail.

### 2. Fetch and look at what changed

```bash
git fetch upstream
PREV=$(git merge-base rebrand upstream/main)   # the upstream commit R&R last merged
git log --oneline "$PREV"..upstream/main
git diff --stat "$PREV" upstream/main
```

Keep `PREV` for step 4. Preview the conflicts without touching your working
tree:

```bash
git merge-tree --write-tree --name-only --messages rebrand upstream/main
```

Exit status 0 means a clean merge; 1 means conflicts, and the output lists the
files. On 2026-12-19 upstream's `main` was two commits past the base and merged
cleanly.

### 3. Merge on its own branch

```bash
git switch -c merge/upstream-$(date +%F) rebrand
git merge upstream/main
```

Merge rather than rebase: R&R keeps upstream's commit ids, so each later merge
only has to reconcile the new commits.

### 4. Resolve conflicts by kind

The files R&R changed that upstream also changed most often in the 30 days
before the base are `CHANGELOG.md`, the website scripts
(`scripts/test-website.py`, `verify-website.py`, `website_i18n.py`,
`website.py`), `.github/workflows/ci.yml`, `package.json`, `package-lock.json`,
the reference and getting-started guides, the skill's reference files, the
website catalogs and the translated READMEs. Expect conflicts there first.

**Brand-generated files.** `package.json` (name, `mcpName`, description,
repository, homepage, bugs, keywords, `bin`, `files`), `package-lock.json`,
`server.json`, `mcp.json`, `.claude-plugin/*.json`, `.codex-plugin/*.json`,
`.cursor-plugin/plugin.json`, `.agents/plugins/marketplace.json`,
`release-please-config.json`, `src/generatedPackageMetadata.ts`, the names block
of `install.sh` and `examples/github-actions/rea-analysis.yml`.

- In the files R&R changes only through the generator, take upstream's
  version, for example `git checkout --theirs package-lock.json server.json mcp.json`.
- In `package.json`, keep upstream's dependency and script changes, and keep
  R&R's `brand:check` script, the brand generator in `metadata:generate` and
  `metadata:check`, and the `npm run brand:check` step at the end of `lint`.
- In `install.sh`, keep upstream's logic and R&R's `$PRODUCT_NAME`, `$COMMAND`
  and `$PACKAGE` in messages.
- Then run `npm run metadata:generate`; it writes the brand values back into
  every one of these files. `npm run metadata:check` must pass.

**Source code and scripts.** Where upstream changed a line that R&R rewrote to
read the brand, keep upstream's change and name the product through `BRAND` or
`PRODUCT_IDENTITY` (TypeScript) or `readBrand()` (scripts). New upstream text
that types "REA" or the old wording merges without a conflict;
`npm run brand:check` points at each one: the name `REA` in strings and
regular expressions in `src/` and `scripts/`, and the upstream identifiers
listed in `upstream.identifiers` of `brand/brand.json` (`rea-agents`,
`mcp__rea__`, `rea.tools` and others) in code, tests, scripts, workflows and
examples ([REBRANDING.md](REBRANDING.md#commands)). If upstream introduces a new
identifier of that kind, add it to the list. The formatter re-wrapped some converted calls over
several lines, so a conflict can be wider than the name it contains. Keep every
compatibility identifier exactly as upstream writes it (`REA_*`, `rea.json`,
provider ids, tool names; see [REBRANDING.md](REBRANDING.md#identifiers-kept-on-purpose)).
Two modules must stay free of project imports, because scripts load them with
plain Node before any build: `src/android/JadxRelease.ts` and
`src/ghidra/GhidraReleasePolicy.ts`. When upstream changes them, keep them that
way; R&R's JADX guidance that names the product lives in
`src/android/JadxGuidance.ts`.

**Tests.** Keep upstream's test logic and use the brand constants where a test
expects the command, server key, package or skill name. The brand check finds
the upstream identifiers in `tests/`, but not a bare `rea` used as the command
or server key, so failing expectations are what show those. Record the CLI golden files again with
`REA_RECORD_CLI_PARITY=1 npm run test:focused -- tests/boundary/cli/cliParityGoldens.test.ts`
and read the diff before committing it. Three more kinds of test change need
care:

- If upstream changes `src/contracts/analysisViewApiSurfaceExample.ts` or
  `analysisViewEnvironmentManifestExample.ts`, keep upstream's change and put
  back R&R's Evidence ids and digests:
  `npm run test:focused -- tests/boundary/mcp/analysisViewMcp.test.ts` fails and
  prints them.
- Strings such as "REA wide marker", "REA fixture prompt" and "Increment REA
  fixture" are bytes inside compiled fixture programs; keep them as upstream
  writes them.
- Tests that copy scripts into a temporary folder must copy
  `scripts/lib/brand.mjs` and `brand/brand.json` too.
  `tests/support/scriptImportClosure.ts` lists the files the brand generator
  reads; if the generator starts managing another file, the two build-fixture
  tests fail and name it.

**The agent skill.** Upstream edits `.agents/skills/reverse-engineer-anything/`;
R&R's authored copy is `.agents/skills/rebuild-rebrand/`, and
`.cursor-plugin/skills/rebuild-rebrand/` is generated from it. Git can put an
upstream skill edit into the generated Cursor copy instead of the authored one:
a test merge on 2026-12-19 did exactly that, without reporting a conflict. So
reset both skill folders to R&R's side, port upstream's changes to the authored
copy explicitly, and regenerate the Cursor copy:

```bash
git restore --source=HEAD --staged --worktree -- .agents/skills/rebuild-rebrand .cursor-plugin/skills/rebuild-rebrand
git diff --relative=.agents/skills/reverse-engineer-anything/ "$PREV" upstream/main > /tmp/upstream-skill.patch
git apply --3way --directory=.agents/skills/rebuild-rebrand /tmp/upstream-skill.patch
git rm -r -q --ignore-unmatch .agents/skills/reverse-engineer-anything .cursor-plugin/skills/reverse-engineer-anything
npm run cursor-plugin:generate
```

When `git apply` reports a conflict, resolve it in `.agents/skills/rebuild-rebrand/`
like any other merge conflict, then run the last command again.

Then read the skill diff: rewrite new text that names REA, `rea setup` or
`mcp__rea__` in R&R's terms, and keep upstream's `metadata.version`.

**Documentation.** Keep upstream's new content and write R&R's names into it:
the product name, the `rebuild-rebrand` command, server key and skill, and the
`mcp__rebuild-rebrand__` tool prefix. Leave `REA_*` names, `rea.json`, provider
ids, tool names and the links to upstream issues, pull requests, commits and CI
runs as they are. Pages upstream added merge without conflicts and still say
REA; list them with
`git diff --name-only --diff-filter=A "$PREV" upstream/main -- docs`. Regenerate
generated sections with `npm run docs:generate`, and leave the
`<!-- BEGIN/END … -->` regions to their generators.

- `README.md` and the 26 translations in `docs/readme/` were rewritten for R&R.
  Keep R&R's versions and carry over what upstream's change means (a new
  feature, a new showcase) by hand, in the English README and every
  translation: the documentation check requires all 27 to link the same pages.
- `CHANGELOG.md`: keep R&R's note at the top and every upstream entry below it,
  unchanged.

**Website.** Pages, templates and figures name the product through
`{{brand.*}}` tokens ([website/README.md](website/README.md#brand-tokens)).

- Where upstream changed text that R&R turned into tokens, keep upstream's text
  and put the tokens back. New upstream text that types REA merges without a
  conflict; `git grep -n -w REA -- website/public website/templates` finds it. Use
  `{{brand.upstream}}` only where a sentence means the upstream project.
- `guides/what-is-reverse-engineering/` was replaced by the new page
  `guides/what-is-software-analysis/`, so an upstream edit to the old page stops
  the merge as a modify/delete conflict (the test merge showed it). Carry the
  edit into the new page by hand, then `git rm` the old path. The other two
  renamed routes, `guides/software-analysis-with-ai/` and
  `blog/software-analysis-models/`, are git renames, and git usually carries
  upstream's edits into them; check that it did.
- Catalogs (`website/locales/*/messages.po`): keep R&R's catalogs, run
  `python3 scripts/website.py sync` and
  `python3 scripts/website.py translations extract`, then translate the new and
  changed messages in all 26 languages. Upstream's own translation of a new
  message, in `upstream/main:website/locales/<language>/messages.po`, is a good
  start once its product name is replaced by a token.

**Images.** Where upstream changed an image R&R redrew (showcase composites,
figures, artwork, the favicon), keep R&R's file with `git checkout --ours`, and
redraw it if upstream's change matters ([brand/GUIDELINES.md](brand/GUIDELINES.md#showcase-images)).

**Workflows and GitHub files.** Keep upstream's changes and R&R's guards:
`website-pages.yml` runs only by hand from this repository, and `release.yml`
still runs only in `morluto/rea` until R&R's first release is planned.

**Files R&R never edits.** `bridge/`, `native/`, `LICENSE`, `licenses/` and
`third_party/` take upstream's version. The package version (`package.json`
`version`, `.release-please-manifest.json`) also stays as upstream sets it.

### 5. Update the base commit record

After the merge, the base is the upstream commit you merged. It is written in
these places; `git grep -n <previous base commit>` finds them:

- `brand/brand.json`: `upstream.baseCommit` and `upstream.baseVersion` (then
  `npm run metadata:generate`);
- the "Based on REA" section of `README.md` and of the 26 translated READMEs;
- the note at the top of `CHANGELOG.md`;
- the table at the top of this file.

### 6. Run the checks

```bash
npm ci --include=dev            # when package-lock.json changed
npm run metadata:check
npm run build
npm run typecheck
npm run lint                    # ends with npm run brand:check
npm run format:check
npm run knip
npm run test:fast
npm run test:built
npm run docs:generate
npm run docs:build
npm run docs:check
npm run cursor-plugin:generate  # then git status: no change expected
python3 scripts/website.py translations check --strict
python3 scripts/website.py check
git grep -n -i -E "reverse[- ]?engineer"
```

The merge is done when:

- every check passes, except the environmental test failures listed in
  [REBRANDING.md](REBRANDING.md#known-environmental-failures), and no test that
  ran before the merge is now skipped or missing, unless upstream removed it;
- the MCP server lists the same tools as upstream's at the merged commit:
  start each build with `node scripts/rea.mjs mcp`, send `initialize` and
  `tools/list` over stdio, and compare the sorted names;
- `node scripts/rea.mjs --help` opens with the brand header and lists the same
  commands as upstream's build;
- each new hit of the phrase search fits one of the exceptions in
  [REBRANDING.md](REBRANDING.md#where-reverse-engineer-still-appears).

Then merge the branch into `rebrand` with `git merge --no-ff`. Never push to
`upstream`.
