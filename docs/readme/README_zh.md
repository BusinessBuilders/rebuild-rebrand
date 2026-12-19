<div align="center">

<img src="../assets/rebuild-rebrand-logo.png" alt="Rebuild & Rebrand 标志：名称上方的 R&R 字母组合" width="200">

# Rebuild & Rebrand

**Understand. Reimagine. Rebuild.**

看到喜欢的功能，就弄懂它的工作原理，一直深入到二进制层面。<br />
向你的编程助手询问某个应用、游戏或网站。R&R 让它能深入内部，<br />
解释功能如何运作、给出证据，并为你的项目实现一个版本。

[![MIT 许可证](https://img.shields.io/badge/license-MIT-4F8CFF?style=flat-square)](../../LICENSE)

<sub>[English](../../README.md) · **简体中文** · [繁體中文](README_zh-TW.md) · [日本語](README_ja.md) · [한국어](README_ko.md) · [Türkçe](README_tr.md) · [Русский](README_ru.md) · [Tiếng Việt](README_vi.md) · [ไทย](README_th.md) · [Deutsch](README_de.md) · [Español](README_es.md) · [Français](README_fr.md) · [Українська](README_uk.md) · [Polski](README_pl.md) · [Português (Brasil)](README_pt-BR.md) · [العربية](README_ar.md) · [فارسی](README_fa.md) · [Bahasa Indonesia](README_id.md) · [Italiano](README_it.md) · [Ελληνικά](README_el.md) · [മലയാളം](README_ml.md) · [Roman Urdu](README_ur-Latn.md) · [Română](README_ro.md) · [Български](README_bg.md) · [हिन्दी](README_hi.md) · [Nederlands](README_nl.md) · [বাংলা](README_bn.md)</sub>

<a href="../../INSTALL.md"><img alt="开始使用" src="https://img.shields.io/badge/Get%20started-4F8CFF?style=for-the-badge" height="40"></a> <a href="https://github.com/BusinessBuilders/rebuild-rebrand"><img alt="在 GitHub 上查看" src="https://img.shields.io/badge/View%20on%20GitHub-23262D?style=for-the-badge&logo=github&logoColor=white" height="40"></a>

<br />

<img src="../assets/readme/hero.jpg" alt="编程助手问 R&R：/usr/bin/true 做了什么。R&R 在 Hopper 中打开它，找到位于 0x100000368 的入口点，并显示两条指令：mov w0, #0x0 和 ret。程序报告成功并退出。" width="1000" />

<sub>R&R 为编程助手在 Hopper 中打开一个真实程序。答案附带了它所依据的指令。</sub>

</div>

## R&R 能做什么

在某个应用里看到想放进自己产品的功能？让编程助手用 R&R 去调查。它可以在没有源代码的情况下检查应用，解释功能如何运作，给出证据，并为你的项目实现一个版本。

R&R 把你的编程助手连接到各种检查工具，覆盖原生二进制文件、JavaScript 和 Electron 应用、.NET 程序集、Android 应用、固件、网站，以及录制下来的运行时和网络活动。你也可以在终端中使用同样的工具。分析在你的电脑上运行，结果会给出每个结论背后的证据和局限。

## 安装

`rebuild-rebrand` npm 包尚未发布，所以目前需要从源码安装 R&R。装好 [Node.js](https://nodejs.org/) 和 git 后，构建它，并把 `rebuild-rebrand` 命令加入 `PATH`：

```bash
git clone https://github.com/BusinessBuilders/rebuild-rebrand.git
cd rebuild-rebrand
npm ci --include=dev
npm run build:cached
npm link
```

然后在你要分析的项目之外、一个可信的文件夹中运行 `rebuild-rebrand setup`。选择你的编程助手，批准设置计划，然后重启助手。setup 会先备份你现有的配置。原生分析可以使用 Hopper、Ghidra、IDA 或 Kuna（如果你已经装有其中之一）；setup 也可以在征得你同意后为你安装 Hopper。接下来按照[你的第一次调查](https://businessbuilders.github.io/rebuild-rebrand/first-investigation/)操作。

[INSTALL.md](../../INSTALL.md) 介绍了每一步、可选的分析工具、更新和卸载。请只从本仓库获取 R&R。

从没用过 AI 编程助手？先读[新手指南](https://businessbuilders.github.io/rebuild-rebrand/guides/new-to-ai-agents/)。第一次接触这个词？读一读[什么是软件分析](https://businessbuilders.github.io/rebuild-rebrand/guides/what-is-software-analysis/)。

setup 支持[这些编程助手](../getting-started/installation.md#supported-agents)；其他支持本地 MCP 服务器的助手可以使用[手动注册](../getting-started/installation.md#mcp-registry)。[安装指南](../getting-started/installation.md)还介绍了更新和故障排查。

## 案例展示

每个示例都从向编程助手提出的一个问题开始。阅读案例研究，看看 R&R 返回了哪些证据，以及结果是怎样核实的。

### 恐龙游戏：改变它的速度

<a href="https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/"><img src="../assets/readme/dino.jpg" alt="重建的恐龙游戏正在跳跃，旁边有速度滑块和编程助手的回答：速度从 6 开始，只要低于 13，每次更新增加 0.001。" width="800" /></a>

找出让游戏加速的规则，再用速度滑块把它重建出来。
[玩重建后的游戏](https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/)

### Notion：追踪一次复制，从页面到剪贴板

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/"><img src="../assets/readme/notion.jpg" alt="Notion 复制操作的路径：从页面经过预加载脚本和主进程，到达 Electron 的剪贴板，由 notion:clipboard:write 通道连接。" width="800" /></a>

一步步追踪 Notion 桌面应用如何复制文字和 HTML，每一步都附上对应的代码。[阅读案例研究](https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/)

### Aegis：重建 Android 应用的登录验证码

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/"><img src="../assets/readme/aegis.jpg" alt="一个演示：把时钟时间换算成 30 秒的时间块和六位验证码，旁边是编程助手的回答：应用把时间块编号与账户密钥混合计算。" width="800" /></a>

找出 Aegis 身份验证器如何生成六位登录验证码，再用一个可以拨动的时钟重建这一计算。[阅读案例研究](https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/)

### DX-Ball：还原游戏的声音左右定位

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/"><img src="../assets/readme/dx-ball.jpg" alt="DX-Ball 的声音左右定位计算：从 0x00406400 处的函数，到经过 3,205 个原始用例核对的可维护 C 代码。" width="800" /></a>

还原砖块的位置如何决定你在哪一侧听到撞击声，并用 3,205 个用例把重建的 C 代码与原版对照检查。
[阅读案例研究](https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/) ·
N0zoM1z0 的[重建仓库](https://github.com/N0zoM1z0/dx-ball)

### CTF：解开 flag 检查器

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/"><img src="../assets/readme/ctf.jpg" alt="flag 检查器的一个掩码只选中一个位置，旁边是编程助手的回答：26 个掩码给出 26 个方程，解出它们就得到 flag。" width="800" /></a>

找出 DownUnderCTF 的 masked squares 题目中的检查，把它们变成方程，再用原始程序确认 flag。
[阅读案例研究](https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/)

### TH04：还原 DOS 游戏的环形弹幕

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/"><img src="../assets/readme/th04.jpg" alt="两个各 16 发子弹的环：一个固定，一个瞄准玩家，子弹之间相隔 16 个角度单位。" width="800" /></a>

找出这款 PC-98 游戏如何排列一圈子弹并瞄准玩家。
[阅读案例研究](https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/) ·
N0zoM1z0 的[重建仓库](https://github.com/N0zoM1z0/th04)

[查看全部案例研究](https://businessbuilders.github.io/rebuild-rebrand/showcase/)

用 R&R 分析过有趣的东西？在 [issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues) 或 [pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls) 中分享，附上目标、你的问题和你的发现。

## R&R 如何工作

1. **你提问**：向编程助手询问你电脑上的某个应用、游戏或网站。
2. **R&R 深入内部**：它借助 Hopper、Ghidra 或 IDA 等工具替编程助手检查目标，找到功能背后的代码。
3. **编程助手阅读证据**：代码、代码在哪里被使用，以及哪些仍然未知。它还可以向 R&R 追问。
4. **编程助手运用所学**：解释这个功能，或者为你的项目实现并测试一个版本。

编程助手通过 MCP 连接 R&R，命令行工具也执行同样的步骤。

<a id="current-status"></a>

## 可以分析什么

R&R 覆盖原生二进制文件、JavaScript 和 Electron 应用、网站、.NET 程序集、Android 应用、固件，以及录制下来的运行时和网络活动。参见[支持的目标与要求](../reference/supported-targets.md)和[指南](https://businessbuilders.github.io/rebuild-rebrand/guides/)。

<a id="choosing-a-deep-analysis-provider"></a>

原生反编译需要选择一个支持目标格式和主机操作系统的提供方。参见[选择深度分析提供方](../reference/supported-targets.md#choosing-a-deep-analysis-provider)。已经在用 Ghidra 或 IDA？参见[让 AI 编程助手使用 Ghidra 或 IDA](https://businessbuilders.github.io/rebuild-rebrand/guides/ghidra-ida-ai-agent/)。

## 附带的工具

- **命令行工具。** 在终端中运行同样的分析，例如 `rebuild-rebrand analyze-javascript-application /path/to/app --json`。参见 [CLI 与 Evidence 指南](../getting-started/cli.md)。
- **供编程助手练习的环境。** 为录制的网页会话或 Linux 桌面应用构建本地副本，让编程助手练习任务并检查结果。参见[用 R&R 构建 RL 环境](../agent-environments-quickstart.md)。

## 常见问题

想知道是否需要 Hopper、应用会不会被上传，或者出了问题该怎么办？[FAQ](https://businessbuilders.github.io/rebuild-rebrand/faq/) 里有答案。其他问题请提交 [GitHub issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues)。

## 文档

先从网站上的[实例指南](https://businessbuilders.github.io/rebuild-rebrand/guides/)开始。需要确切的选项、前置条件和结果约定时：

- [安装与设置](../getting-started/installation.md)：编程助手注册、提供方配置、更新和卸载。
- [就绪检查与故障排查](../getting-started/installation.md#check-readiness-for-your-task)：诊断某个编程助手或分析引擎。
- [CLI 与 Evidence](../getting-started/cli.md)：命令、提供方选择、快照、导入/导出和退出状态。
- [MCP 约定](../reference/mcp-contracts.md)和[编程助手提示词](../getting-started/mcp-prompts.md)：工具结果、会话和引导式调查。
- [工具目录](../reference/mcp-contracts.md#generated-catalog)：自动生成的工具、提供方和 CLI 命令清单。

请通过 [SECURITY.md](../../SECURITY.md) 报告安全漏洞。

## 基于 REA

Rebuild & Rebrand 是一个独立发行版，构建自 [REA](https://github.com/morluto/rea)——由 [morluto](https://github.com/morluto) 开发、以 MIT 许可证发布的开源软件分析工具。它构建自 REA 提交 `a8cfec48ca3761c1a8f73f336d2f784d07032c6e`（版本 7.1.0）。

Rebuild & Rebrand 由 [Business Builders](https://github.com/BusinessBuilders) 维护。它与 REA 项目没有隶属关系，也未获得 REA 项目的认可。

- [UPSTREAM.md](../../UPSTREAM.md)： 原始项目、确切的基准提交，以及如何合并 REA 之后的更新。
- [REBRANDING.md](../../REBRANDING.md)： 相对 REA 改了什么、为保持兼容保留了什么，以及如何再次更改产品名称。

## 参与贡献

欢迎你一起改进 R&R！[提交 issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues) 报告 bug 或建议新功能，或者[发送 pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls) 改进代码或文档。开发环境和检查见 [CONTRIBUTING.md](../../CONTRIBUTING.md)，验证流程见[测试指南](../development/testing.md)。

R&R 的存在，离不开每一位构建、测试和改进 REA 的人。

<a href="https://businessbuilders.github.io/rebuild-rebrand/contributors/">
  <img src="../../website/public/contributors/avatars.png" alt="REA 贡献者" />
</a>

## 免责声明

负责任使用的指引见 [DISCLAIMER.md](../../DISCLAIMER.md)。

本项目关于非法或未经授权使用的立场适用于 R&R 的所有版本、分发渠道和平台；每份副本都保留其适用的许可证。

R&R 用于合法的研究、教育、互操作、软件保存，以及分析你拥有或获准检查的软件。

## 许可证

[MIT](../../LICENSE)

R&R 编写的代码采用 MIT 许可证。第三方材料保留各自的许可证和版权声明；依赖清单、保留的许可证文本和外部工具条款见[第三方声明](../../THIRD_PARTY_NOTICES.md)。

**你必须合法获取并获授权使用商业工具**，包括 IDA Pro / Hex-Rays 反编译器、Hopper 和 JEB，并遵守其适用的许可证。R&R 不授予任何工具许可证、密钥或激活权利。试用版和演示版仍受供应商条款约束，包括对用户、功能、自动化和输出共享的限制。破解版、被盗密钥、未经授权的密钥共享以及绕过许可证限制均不被允许。本指引不修改 MIT 许可证或第三方许可证。
