<div align="center">

<img src="docs/assets/rebuild-rebrand-logo.png" alt="Rebuild & Rebrand logo: the R&R monogram above the name" width="200">

# Rebuild & Rebrand

**Understand. Reimagine. Rebuild.**

See a feature you like. Understand how it works, down to the binary level.<br />
Ask your coding agent about an app, a game or a website. R&R lets it look inside,<br />
explain how a feature works, show the evidence, and build a version for your project.

[![MIT license](https://img.shields.io/badge/license-MIT-4F8CFF?style=flat-square)](LICENSE)

<sub>**English** · [简体中文](docs/readme/README_zh.md) · [繁體中文](docs/readme/README_zh-TW.md) · [日本語](docs/readme/README_ja.md) · [한국어](docs/readme/README_ko.md) · [Türkçe](docs/readme/README_tr.md) · [Русский](docs/readme/README_ru.md) · [Tiếng Việt](docs/readme/README_vi.md) · [ไทย](docs/readme/README_th.md) · [Deutsch](docs/readme/README_de.md) · [Español](docs/readme/README_es.md) · [Français](docs/readme/README_fr.md) · [Українська](docs/readme/README_uk.md) · [Polski](docs/readme/README_pl.md) · [Português (Brasil)](docs/readme/README_pt-BR.md) · [العربية](docs/readme/README_ar.md) · [فارسی](docs/readme/README_fa.md) · [Bahasa Indonesia](docs/readme/README_id.md) · [Italiano](docs/readme/README_it.md) · [Ελληνικά](docs/readme/README_el.md) · [മലയാളം](docs/readme/README_ml.md) · [Roman Urdu](docs/readme/README_ur-Latn.md) · [Română](docs/readme/README_ro.md) · [Български](docs/readme/README_bg.md) · [हिन्दी](docs/readme/README_hi.md) · [Nederlands](docs/readme/README_nl.md) · [বাংলা](docs/readme/README_bn.md)</sub>

<a href="INSTALL.md"><img alt="Get started" src="https://img.shields.io/badge/Get%20started-4F8CFF?style=for-the-badge" height="40"></a> <a href="https://github.com/BusinessBuilders/rebuild-rebrand"><img alt="View on GitHub" src="https://img.shields.io/badge/View%20on%20GitHub-23262D?style=for-the-badge&logo=github&logoColor=white" height="40"></a>

<br />

<img src="docs/assets/readme/hero.jpg" alt="Your coding agent asks R&R what /usr/bin/true does. R&R opens it in Hopper, finds the entry point at 0x100000368, and shows the two instructions: mov w0, #0x0 and ret. The program reports success and exits." width="1000" />

<sub>R&R opening a real program in Hopper for an agent. The answer comes with the instructions behind it.</sub>

</div>

## What R&R does

See a feature in an app that you want in your own product? Ask your agent to
investigate it with R&R. It can inspect the app without its source code,
explain how the feature works, show the evidence, and build a version for your
project.

R&R connects your agent to tools for inspecting native binaries, JavaScript and
Electron apps, .NET assemblies, Android apps, firmware, websites, and recorded
runtime and network activity. You can also use the same tools from your
terminal. Analysis runs on your computer, and results include the evidence and
limitations behind each conclusion.

## Install

The `rebuild-rebrand` npm package is not published yet, so R&R installs from
source today. With [Node.js](https://nodejs.org/) and git installed, build it
and put the `rebuild-rebrand` command on your `PATH`:

```bash
git clone https://github.com/BusinessBuilders/rebuild-rebrand.git
cd rebuild-rebrand
npm ci --include=dev
npm run build:cached
npm link
```

Then run `rebuild-rebrand setup` from a trusted folder outside the project you
plan to analyze. Choose your agent, approve the setup plan, then restart your
agent. Setup backs up your existing configuration first. Native analysis can
use Hopper, Ghidra, IDA or Kuna if you have one; setup can install Hopper for
you after asking. Then follow
[your first investigation](https://businessbuilders.github.io/rebuild-rebrand/first-investigation/).

[INSTALL.md](INSTALL.md) covers each step, the optional analysis tools, updates
and removal. Get R&R only from this repository.

Never used an AI agent? Start with the
[beginner's guide](https://businessbuilders.github.io/rebuild-rebrand/guides/new-to-ai-agents/).
New to the term? Read [what software analysis is](https://businessbuilders.github.io/rebuild-rebrand/guides/what-is-software-analysis/).

Setup works with the [supported agents](docs/getting-started/installation.md#supported-agents);
other agents that support local MCP servers can use
[manual registration](docs/getting-started/installation.md#mcp-registry). The
[installation guide](docs/getting-started/installation.md) also covers updates
and troubleshooting.

## Showcases

Each example starts with one question to an agent. Read the case study to see
the evidence R&R returned and how the result was checked.

### Dinosaur game: change how fast it runs

<a href="https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/"><img src="docs/assets/readme/dino.jpg" alt="The rebuilt dinosaur game mid-jump with a speed slider, next to the agent's answer: the speed starts at 6 and grows by 0.001 each update while it is below 13." width="800" /></a>

Find the rule that makes the game speed up, then rebuild it with a speed slider.
[Play the rebuilt game](https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/)

### Notion: follow a copy from the page to the clipboard

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/"><img src="docs/assets/readme/notion.jpg" alt="The path of Notion's copy action, from the page through the preload and main process to Electron's clipboard, joined by the notion:clipboard:write channel." width="800" /></a>

Trace how Notion's desktop app copies text and HTML, step by step, with the
code at each step. [Read the case study](https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/)

### Aegis: rebuild an Android app's login codes

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/"><img src="docs/assets/readme/aegis.jpg" alt="A demo that turns a clock time into a 30-second block and a six-digit code, next to the agent's answer: the app mixes the block number with the account key." width="800" /></a>

Find how the Aegis authenticator makes its six-digit login codes, then rebuild
the calculation with a clock you can move. [Read the case study](https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/)

### DX-Ball: recover a game's sound panning

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/"><img src="docs/assets/readme/dx-ball.jpg" alt="The DX-Ball sound-pan calculation, from the function at 0x00406400 to maintained C code checked against 3,205 original cases." width="800" /></a>

Recover how a brick's position sets where you hear the hit, and check the
rebuilt C against the original in 3,205 cases.
[Read the case study](https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/) ·
[Reconstruction repository](https://github.com/N0zoM1z0/dx-ball) by N0zoM1z0

### CTF: solve a flag checker

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/"><img src="docs/assets/readme/ctf.jpg" alt="One of the flag checker's masks selecting a single position, next to the agent's answer: 26 masks give 26 equations, and solving them gives the flag." width="800" /></a>

Find the checks in DownUnderCTF's masked squares challenge, turn them into
equations, and confirm the flag with the original program.
[Read the case study](https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/)

### TH04: recover a DOS game's bullet rings

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/"><img src="docs/assets/readme/th04.jpg" alt="Two 16-bullet rings, one fixed and one aimed at the player, spaced 16 angle units apart." width="800" /></a>

Find how the PC-98 game spaces a ring of bullets and aims it at the player.
[Read the case study](https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/) ·
[Reconstruction repository](https://github.com/N0zoM1z0/th04) by N0zoM1z0

[See all case studies](https://businessbuilders.github.io/rebuild-rebrand/showcase/)

Used R&R on something interesting? Share it in an
[issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues) or a
[pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls) with the target, your
question, and what you found.

## How R&R works

1. **You ask** your agent about an app, a game or a website on your computer.
2. **R&R looks inside** it for your agent, using tools such as Hopper, Ghidra
   or IDA, and finds the code behind the feature.
3. **Your agent reads the evidence**: the code, where it is used, and what is
   still unknown. It can ask R&R follow-up questions.
4. **Your agent uses what it learned** to explain the feature, or to build and
   test a version for your project.

Agents connect to R&R through MCP, and the command-line tool runs the same steps.

<a id="current-status"></a>

## What you can analyze

R&R covers native binaries, JavaScript and Electron apps, websites, .NET
assemblies, Android apps, firmware, and recorded runtime and network activity.
See [supported targets and requirements](docs/reference/supported-targets.md)
and the [guides](https://businessbuilders.github.io/rebuild-rebrand/guides/).

<a id="choosing-a-deep-analysis-provider"></a>

For native decompilation, choose a provider that supports your target format
and host OS. See [choosing a deep analysis provider](docs/reference/supported-targets.md#choosing-a-deep-analysis-provider).
Already use Ghidra or IDA? See [use Ghidra or IDA with an AI agent](https://businessbuilders.github.io/rebuild-rebrand/guides/ghidra-ida-ai-agent/).

## Also in the box

- **A command-line tool.** Run the same analysis from your terminal, for
  example `rebuild-rebrand analyze-javascript-application /path/to/app --json`.
  See the [CLI and Evidence guide](docs/getting-started/cli.md).
- **Practice environments for agents.** Build a local copy of a recorded web
  session or a Linux desktop app so an agent can practice a task and check its
  result. See [Build RL environments with R&R](docs/agent-environments-quickstart.md).

## Questions

Wondering whether you need Hopper, whether your app gets uploaded, or what to
do when something breaks? The [FAQ](https://businessbuilders.github.io/rebuild-rebrand/faq/)
has answers. For anything else, open a
[GitHub issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues).

## Documentation

Start with the website's [worked guides](https://businessbuilders.github.io/rebuild-rebrand/guides/).
For exact options, prerequisites and result contracts:

- [Installation and setup](docs/getting-started/installation.md): agent registration, provider configuration, updates and uninstall.
- [Readiness and troubleshooting](docs/getting-started/installation.md#check-readiness-for-your-task): diagnose one agent or analysis engine.
- [CLI and Evidence](docs/getting-started/cli.md): commands, provider selection, snapshots, import/export and exit statuses.
- [MCP contracts](docs/reference/mcp-contracts.md) and [agent prompts](docs/getting-started/mcp-prompts.md): tool results, sessions and guided investigations.
- [Tool catalog](docs/reference/mcp-contracts.md#generated-catalog): generated inventory of tools, providers and CLI commands.

Report vulnerabilities through [SECURITY.md](SECURITY.md).

## Based on REA

Rebuild & Rebrand is an independent distribution of
[REA](https://github.com/morluto/rea), the open-source software-analysis tool
by [morluto](https://github.com/morluto), published under the
[MIT license](LICENSE) (`Copyright (c) 2026 morluto`). R&R starts from REA
commit `a8cfec48ca3761c1a8f73f336d2f784d07032c6e` (version 7.1.0) and keeps
every feature, integration and platform. It changes the name, the look and the
wording, and it keeps REA's compatibility identifiers, such as the `REA_*`
settings and the `rea.json` configuration file, so existing setups keep
working.

Rebuild & Rebrand is maintained by
[Business Builders](https://github.com/BusinessBuilders). It is not affiliated
with or endorsed by the REA project or its maintainers.

## Contributing

We'd love your help with R&R! [Open an issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues) to
report a bug or suggest a feature, or [send a pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls)
to improve the code or docs. See [CONTRIBUTING.md](CONTRIBUTING.md) for
development setup and checks, and the [testing guide](docs/development/testing.md)
for verification lanes.

R&R exists because of everyone who built, tested and improved REA.

<a href="https://businessbuilders.github.io/rebuild-rebrand/contributors/">
  <img src="website/public/contributors/avatars.png" alt="REA contributors" />
</a>

## Disclaimer

See [DISCLAIMER.md](DISCLAIMER.md) for responsible-use guidance.

The project's position on illegal or unauthorized use covers all R&R versions,
distribution channels, and platforms; each copy retains its applicable licenses.

R&R is for lawful research, education, interoperability, software preservation,
and analysis of software you own or are authorized to examine.

## License

[MIT](LICENSE)

R&R is licensed under MIT. The [LICENSE](LICENSE) file keeps the copyright
notice of the upstream REA project. Third-party material retains its own
licenses and copyright notices; see
[Third-party notices](THIRD_PARTY_NOTICES.md) for the dependency inventory,
preserved license texts, and external-tool terms.

**You must legally obtain and be authorized to use commercial tools**, including
IDA Pro / Hex-Rays decompilers, Hopper, and JEB, under their applicable
licenses. R&R grants no tool license, key, or activation entitlement. Trials and
demos remain subject to vendor terms, including user, feature, automation, and
output sharing restrictions. Cracked copies, stolen keys, unauthorized key
sharing, and bypassing license restrictions are not authorized. This guidance
does not amend MIT or third-party licenses.
