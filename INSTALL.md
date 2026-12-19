# Install Rebuild & Rebrand

Rebuild & Rebrand (R&R) connects your coding agent to local software-analysis
tools through one CLI and one MCP server. The `rebuild-rebrand` npm package is
not published yet, so today you install R&R from source. This page is the short
route. [Installation and setup](docs/getting-started/installation.md) is the
detailed reference for agent registration, analysis engines, updates and
removal.

## What you need

- **Node.js** `^22.23.4 || ^24.22.1 || >=26.12.1`. The version in
  [`.nvmrc`](.nvmrc) is the one the project is built and tested with. npm
  refuses to install with any other Node.js version, because the repository
  turns on `engine-strict`. See
  [host compatibility](docs/reference/supported-targets.md#host-compatibility)
  for older Macs, Windows on ARM and WSL2.
- **git**, to clone the repository.
- **Python 3**, only for some optional features, such as Linux Hopper demo
  sessions. The guide for each feature lists what it needs.
- **An analysis engine, if you want native decompilation.** R&R reads many
  formats on its own and needs no engine for JavaScript analysis. For compiled
  programs it can use [Hopper](docs/getting-started/installation.md#hopper),
  [Ghidra](docs/getting-started/installation.md#ghidra),
  [IDA](docs/providers/ida-provider.md),
  [Kuna](docs/kuna-provider.md) or
  [JEB](docs/providers/jeb-analysis.md), and the
  [Rizin and objdump integrations](docs/reverse-engineering-tools.md) use tools
  you supply. Each guide states what it needs on your computer. Setup can
  install Hopper after asking you; Ghidra, IDA and the others are
  bring-your-own. See
  [choosing a deep analysis provider](docs/reference/supported-targets.md#choosing-a-deep-analysis-provider).

## Build from source

```bash
git clone https://github.com/BusinessBuilders/rebuild-rebrand.git
cd rebuild-rebrand
npm ci --include=dev
npm run build:cached
```

`npm run build:cached` compiles the runtime and packages the bundled agent
skill. Keep the checkout where it is: setup tells your agents to start R&R from
it, through the `rebuild-rebrand` command that `npm link` creates or through
this folder's `scripts/rea.mjs`.

Two hosts need a different step:

- **Windows:** the build does not include the Windows x64 native addon that
  native controls use. See
  [Windows source checkouts](CONTRIBUTING.md#windows-source-checkouts).
- **FreeBSD and other hosts without a Turborepo binary:** run
  `npm run build:direct` instead of `npm run build:cached`. See
  [FreeBSD and other non-Turborepo source checkouts](CONTRIBUTING.md#freebsd-and-other-non-turborepo-source-checkouts).

## Put the command on your PATH

From the checkout, run:

```bash
npm link
```

This makes `rebuild-rebrand` available in every terminal. The same package also
provides `rea` and `rea-agents` as compatibility names for the same CLI.

If you prefer not to link, run the CLI through Node.js instead. Wherever these
docs say `rebuild-rebrand …`, use
`node /absolute/path/to/rebuild-rebrand/scripts/rea.mjs …`, for example:

```bash
node scripts/rea.mjs --help
```

If `npm link` stops with an `EACCES` permission error, your Node.js is
installed for all users. Use the `node scripts/rea.mjs` form, or install
Node.js with a version manager such as nvm so that global commands go to your
home folder.

Do not run `npx rebuild-rebrand` inside the checkout. The checkout's package
name is `rebuild-rebrand`, so npm can pick the checkout instead of a release.

## Connect your agent

Open a terminal in a trusted folder outside the project you plan to analyze,
then run:

```bash
rebuild-rebrand setup
```

Choose your agent, review the plan, approve it, then restart the agents that
setup names. Setup:

- connects the agents you choose to R&R's local MCP server, under the server
  name `rebuild-rebrand`, and installs the bundled `rebuild-rebrand` skill;
- shows every planned change and writes nothing until you approve it;
- backs up each configuration file before it changes it;
- installs Hopper only if you approve that separately, and lists the download
  source and commands of any software it would install;
- never installs or upgrades Homebrew, Node.js, npm, Java or Ghidra.

To see the plan without changing anything, add `--dry-run`. The
[supported agents](docs/getting-started/installation.md#supported-agents) list
gives the client ID for each agent, and
[client configuration](docs/getting-started/client-configuration.md) covers
each agent's settings. Agents that setup does not support can use
[manual registration](docs/getting-started/installation.md#mcp-registry).

## Check that it works

```bash
rebuild-rebrand doctor
```

Doctor only reads: it checks this computer and your agents' configuration and
changes nothing. To check one thing, add `--client <id>` for one agent,
`--provider <id>` for one analysis engine, or `--skill` for the installed skill.
Add `--json` for a machine-readable report. See
[check readiness for your task](docs/getting-started/installation.md#check-readiness-for-your-task).

## Update

In the checkout, run:

```bash
git pull
npm ci --include=dev
npm run build:cached
```

Then restart your agents so they start the new build. `rebuild-rebrand update`
does not update a source checkout, including one you linked with `npm link`: it
stops before contacting any package registry, exits with an error, and names
the two commands to run instead, `git pull` and then `npm run build:cached`.
`rebuild-rebrand update` is for npm or Bun global installations of the
published package.

If the bundled skill changed, refresh each installed copy too. Preview the
change for one agent, for example Claude Code:

```bash
rebuild-rebrand setup --skill-client claude_code --dry-run --json
```

Review the plan, then apply it with
`rebuild-rebrand setup --skill-client claude_code --yes --json`.

## Remove

```bash
rebuild-rebrand uninstall
```

This removes the agent registrations and skill files that R&R manages for your
user account. It keeps Hopper, Node.js, your Evidence files and captures, other
skills and other MCP servers, and the provider settings file `rea.json`. Two
options change the scope:

- `--project DIR` removes R&R's entries from the supported project
  configuration files in one directory instead.
- `--purge-data` also deletes R&R's caches and state.

You cannot combine the two. To remove the linked command, run
`npm uninstall -g rebuild-rebrand`, then delete the checkout. See
[diagnose, update, and remove](docs/getting-started/installation.md#diagnose-update-and-remove).

## Once the package is published

When the `rebuild-rebrand` npm package is published, you will not need a
checkout. Setup will be one command:

```bash
npx rebuild-rebrand setup
```

To update, run `npx rebuild-rebrand@latest setup` again, or
`rebuild-rebrand update` for a global npm or Bun installation.
[Package runners and global installation](docs/getting-started/installation.md#package-runners-and-global-installation)
covers global installs, Bun and version pinning.

## If you also use REA

R&R is based on [REA](https://github.com/morluto/rea), and the two can be
registered with the same agent: REA's MCP server is named `rea`, R&R's is named
`rebuild-rebrand`, and each has its own skill. Both servers offer the same
tools, so an agent with both registered sees every tool twice. Keep one
registered unless you are comparing them.

Three things are shared, because R&R keeps REA's compatibility identifiers:

- **Commands.** Both packages provide the `rea` and `rea-agents` commands, so
  only one of them can own those names on your `PATH`. If REA is installed
  globally and `npm link` reports that a command already exists, run R&R with
  `node scripts/rea.mjs` instead, or remove the global REA package first.
- **Settings.** Both read the same `REA_*` environment variables and the same
  `rea.json` provider settings file.
- **Caches.** Both use the same cache and state folders, such as `~/.rea` and
  the default Kuna cache. `rebuild-rebrand uninstall --purge-data` deletes
  them, so it also clears REA's caches.
