# Install Rebuild & Rebrand

R&R connects your coding agent to local software-analysis tools through one CLI
and one MCP server. The `rebuild-rebrand` npm package is not published yet, so
the working path today is from source. This page is the short route;
[installation and setup](docs/getting-started/installation.md) is the detailed
reference for agent registration, analysis engines, updates and removal.

## Prerequisites

- **Node.js** `^22.23.4 || ^24.22.1 || >=26.12.1` — the release pinned in
  [`.nvmrc`](.nvmrc) is the tested one. The build refuses other versions.
- **git** to clone this repository.
- **Python 3** for some features (for example, the Linux Hopper demo runtime).
- Optional analysis tools: R&R runs without them, and installs none of them.
  Native decompilation can use [Hopper](docs/getting-started/installation.md#hopper),
  [Ghidra](docs/getting-started/installation.md#ghidra),
  [IDA](docs/providers/ida-provider.md),
  [Kuna](docs/kuna-provider.md) or
  [JEB](docs/providers/jeb-analysis.md); caller-supplied
  [objdump and Rizin](docs/reverse-engineering-tools.md) are also supported.
  Each linked guide states its host and license requirements. Ghidra and IDA
  are bring-your-own.

## Build from source

```bash
git clone https://github.com/BusinessBuilders/rebuild-rebrand.git
cd rebuild-rebrand
npm ci --include=dev
npm run build:cached
```

Add `--recurse-submodules` to the clone (or run
`git submodule update --init --recursive`) before the build when you plan to
use the firmware features that need the pinned Binwalk and Unblob sources.

The build compiles the runtime and packages the bundled agent skill. It does
not build the Windows native addon; see
[Windows source checkouts](CONTRIBUTING.md#windows-source-checkouts) for that
separate step.

## Get the command

One of the following, from the checkout:

- `npm link` once, to put the `rebuild-rebrand` command on your `PATH`.
  `rea` and `rea-agents` remain available as compatibility aliases of the same
  CLI.
- Or run the CLI directly, without linking anything:
  `node scripts/rea.mjs --help`.

Avoid `npx rebuild-rebrand` from inside this checkout: the checkout's package
name is `rebuild-rebrand`, so npm can select the checkout instead of a release.

## Register R&R with your agent

```bash
rebuild-rebrand setup
```

or, without linking:

```bash
node scripts/rea.mjs setup
```

Setup connects your selected agents to R&R's local MCP server and installs the
bundled agent skill. It shows every planned change first, backs up the
configuration files it edits, and writes nothing until you approve the plan. It
can install Hopper for you, but only after a separate explicit approval. It
never installs or upgrades Node.js, npm, Java, Ghidra or any other unrelated
software.

Choose your agent, approve the plan, then restart the agents setup names. See
[supported agents](docs/getting-started/installation.md#supported-agents) for
the full list and [client configuration](docs/getting-started/client-configuration.md)
for per-agent settings.

## Check readiness

```bash
rebuild-rebrand doctor
```

Doctor reads host prerequisites and agent configuration without changing
anything. Add `--client <id>` to require one agent registration, `--provider <id>`
for one analysis engine, `--skill` for the installed skill, and `--json` for a
machine-readable report. See
[check readiness for your task](docs/getting-started/installation.md#check-readiness-for-your-task).

## Update

```bash
git pull
npm ci --include=dev
npm run build:cached
```

If the bundled skill changed, refresh each installed copy before restarting its
agent, for example
`rebuild-rebrand setup --skill-client claude_code --dry-run --json` followed by
the same command with `--yes`.

## Remove

```bash
rebuild-rebrand uninstall
```

This removes R&R-owned agent registrations and managed skill files. It preserves
Hopper, Node.js, Evidence files, captures, unrelated skills and other MCP
servers. Use `--project DIR` to remove R&R-owned entries from one project
directory instead, or `--purge-data` to also clear R&R caches and state at the
user level. See [diagnose, update, and remove](docs/getting-started/installation.md#diagnose-update-and-remove).

## Once the package is published

When the `rebuild-rebrand` npm package is published, the one-command install is:

```bash
npx rebuild-rebrand setup
```

and the update path is `npx rebuild-rebrand@latest setup`, or
`rebuild-rebrand update` for a global npm or Bun installation.
[Package runners and global installation](docs/getting-started/installation.md#package-runners-and-global-installation)
covers global installs, Bun, and version pinning.

## Alongside an existing REA installation

R&R can coexist with an installed [REA](https://github.com/morluto/rea):
R&R registers its MCP server under the `rebuild-rebrand` key, so an agent can
hold a `rea` (REA) registration and a `rebuild-rebrand` (R&R) registration at
the same time. The `rea` shell command is provided by both packages, so
install only one of the two globally and give the other a different name or
call it through its full path.
