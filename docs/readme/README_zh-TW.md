<div align="center">

<img src="../assets/rebuild-rebrand-logo.png" alt="Rebuild & Rebrand 標誌：名稱上方的 R&R 字母組合" width="200">

# Rebuild & Rebrand

**Understand. Reimagine. Rebuild.**

看到喜歡的功能，就弄懂它的運作方式，一路深入到二進位層面。<br />
向你的程式設計助手詢問某個應用程式、遊戲或網站。R&R 讓它能深入內部，<br />
解釋功能如何運作、提出證據，並為你的專案實作一個版本。

[![MIT 授權條款](https://img.shields.io/badge/license-MIT-4F8CFF?style=flat-square)](../../LICENSE)

<sub>[English](../../README.md) · [简体中文](README_zh.md) · **繁體中文** · [日本語](README_ja.md) · [한국어](README_ko.md) · [Türkçe](README_tr.md) · [Русский](README_ru.md) · [Tiếng Việt](README_vi.md) · [ไทย](README_th.md) · [Deutsch](README_de.md) · [Español](README_es.md) · [Français](README_fr.md) · [Українська](README_uk.md) · [Polski](README_pl.md) · [Português (Brasil)](README_pt-BR.md) · [العربية](README_ar.md) · [فارسی](README_fa.md) · [Bahasa Indonesia](README_id.md) · [Italiano](README_it.md) · [Ελληνικά](README_el.md) · [മലയാളം](README_ml.md) · [Roman Urdu](README_ur-Latn.md) · [Română](README_ro.md) · [Български](README_bg.md) · [हिन्दी](README_hi.md) · [Nederlands](README_nl.md) · [বাংলা](README_bn.md)</sub>

<a href="../../INSTALL.md"><img alt="開始使用" src="https://img.shields.io/badge/Get%20started-4F8CFF?style=for-the-badge" height="40"></a> <a href="https://github.com/BusinessBuilders/rebuild-rebrand"><img alt="在 GitHub 上檢視" src="https://img.shields.io/badge/View%20on%20GitHub-23262D?style=for-the-badge&logo=github&logoColor=white" height="40"></a>

<br />

<img src="../assets/readme/hero.jpg" alt="程式設計助手問 R&R：/usr/bin/true 做了什麼。R&R 在 Hopper 中開啟它，找到位於 0x100000368 的進入點，並顯示兩條指令：mov w0, #0x0 和 ret。程式回報成功並結束。" width="1000" />

<sub>R&R 為程式設計助手在 Hopper 中開啟一個真實程式。答案附上了它所依據的指令。</sub>

</div>

## R&R 能做什麼

在某個應用程式裡看到想放進自己產品的功能？請程式設計助手用 R&R 去調查。它可以在沒有原始碼的情況下檢查應用程式，解釋功能如何運作，提出證據，並為你的專案實作一個版本。

R&R 把你的程式設計助手連接到各種檢查工具，涵蓋原生二進位檔、JavaScript 和 Electron 應用程式、.NET 組件、Android 應用程式、韌體、網站，以及錄製下來的執行階段和網路活動。你也可以在終端機中使用同樣的工具。分析在你的電腦上執行，結果會列出每個結論背後的證據和限制。

## 安裝

`rebuild-rebrand` npm 套件尚未發布，所以目前需要從原始碼安裝 R&R。裝好 [Node.js](https://nodejs.org/) 和 git 後，建置它，並把 `rebuild-rebrand` 命令加入 `PATH`：

```bash
git clone https://github.com/BusinessBuilders/rebuild-rebrand.git
cd rebuild-rebrand
npm ci --include=dev
npm run build:cached
npm link
```

接著在你要分析的專案之外、一個可信任的資料夾中執行 `rebuild-rebrand setup`。選擇你的程式設計助手，核准設定計畫，然後重新啟動助手。setup 會先備份你現有的設定。原生分析可以使用 Hopper、Ghidra、IDA 或 Kuna（如果你已經裝有其中之一）；setup 也可以在徵得你同意後替你安裝 Hopper。然後依照[你的第一次調查](https://businessbuilders.github.io/rebuild-rebrand/first-investigation/)操作。

[INSTALL.md](../../INSTALL.md) 說明了每個步驟、可選的分析工具、更新和移除。請只從本儲存庫取得 R&R。

從沒用過 AI 程式設計助手？先讀[新手指南](https://businessbuilders.github.io/rebuild-rebrand/guides/new-to-ai-agents/)。第一次接觸這個詞？讀一讀[什麼是軟體分析](https://businessbuilders.github.io/rebuild-rebrand/guides/what-is-software-analysis/)。

setup 支援[這些程式設計助手](../getting-started/installation.md#supported-agents)；其他支援本機 MCP 伺服器的助手可以使用[手動註冊](../getting-started/installation.md#mcp-registry)。[安裝指南](../getting-started/installation.md)也說明了更新和疑難排解。

## 案例展示

每個範例都從向程式設計助手提出的一個問題開始。閱讀案例研究，看看 R&R 回傳了哪些證據，以及結果是怎麼核實的。

### 恐龍遊戲：改變它的速度

<a href="https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/"><img src="../assets/readme/dino.jpg" alt="重建的恐龍遊戲正在跳躍，旁邊有速度滑桿和程式設計助手的回答：速度從 6 開始，只要低於 13，每次更新增加 0.001。" width="800" /></a>

找出讓遊戲加速的規則，再用速度滑桿把它重建出來。
[玩重建後的遊戲](https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/)

### Notion：追蹤一次複製，從頁面到剪貼簿

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/"><img src="../assets/readme/notion.jpg" alt="Notion 複製操作的路徑：從頁面經過預載入腳本和主行程，到達 Electron 的剪貼簿，由 notion:clipboard:write 通道連接。" width="800" /></a>

一步步追蹤 Notion 桌面應用程式如何複製文字和 HTML，每一步都附上對應的程式碼。[閱讀案例研究](https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/)

### Aegis：重建 Android 應用程式的登入驗證碼

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/"><img src="../assets/readme/aegis.jpg" alt="一個示範：把時鐘時間換算成 30 秒的時間區塊和六位數驗證碼，旁邊是程式設計助手的回答：應用程式把時間區塊編號與帳戶金鑰混合計算。" width="800" /></a>

找出 Aegis 驗證器如何產生六位數登入驗證碼，再用一個可以撥動的時鐘重建這個計算。[閱讀案例研究](https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/)

### DX-Ball：還原遊戲的聲音左右定位

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/"><img src="../assets/readme/dx-ball.jpg" alt="DX-Ball 的聲音左右定位計算：從 0x00406400 處的函式，到經過 3,205 個原始案例核對的可維護 C 程式碼。" width="800" /></a>

還原磚塊的位置如何決定你在哪一側聽到撞擊聲，並用 3,205 個案例把重建的 C 程式碼與原版對照檢查。
[閱讀案例研究](https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/) ·
N0zoM1z0 的[重建儲存庫](https://github.com/N0zoM1z0/dx-ball)

### CTF：解開 flag 檢查器

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/"><img src="../assets/readme/ctf.jpg" alt="flag 檢查器的一個遮罩只選中一個位置，旁邊是程式設計助手的回答：26 個遮罩給出 26 個方程式，解出它們就得到 flag。" width="800" /></a>

找出 DownUnderCTF 的 masked squares 題目中的檢查，把它們轉成方程式，再用原始程式確認 flag。
[閱讀案例研究](https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/)

### TH04：還原 DOS 遊戲的環形彈幕

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/"><img src="../assets/readme/th04.jpg" alt="兩個各有 16 發子彈的環：一個固定，一個瞄準玩家，子彈之間相隔 16 個角度單位。" width="800" /></a>

找出這款 PC-98 遊戲如何排列一圈子彈並瞄準玩家。
[閱讀案例研究](https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/) ·
N0zoM1z0 的[重建儲存庫](https://github.com/N0zoM1z0/th04)

[查看所有案例研究](https://businessbuilders.github.io/rebuild-rebrand/showcase/)

用 R&R 分析過有趣的東西？在 [issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues) 或 [pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls) 中分享，附上目標、你的問題和你的發現。

## R&R 如何運作

1. **你提問**：向程式設計助手詢問你電腦上的某個應用程式、遊戲或網站。
2. **R&R 深入內部**：它借助 Hopper、Ghidra 或 IDA 等工具替程式設計助手檢查目標，找到功能背後的程式碼。
3. **程式設計助手閱讀證據**：程式碼、程式碼在哪裡被使用，以及哪些仍然未知。它也可以向 R&R 追問。
4. **程式設計助手運用所學**：解釋這個功能，或者為你的專案實作並測試一個版本。

程式設計助手透過 MCP 連接 R&R，命令列工具也執行同樣的步驟。

<a id="current-status"></a>

## 可以分析什麼

R&R 涵蓋原生二進位檔、JavaScript 和 Electron 應用程式、網站、.NET 組件、Android 應用程式、韌體，以及錄製下來的執行階段和網路活動。請參閱[支援的目標與需求](../reference/supported-targets.md)和[指南](https://businessbuilders.github.io/rebuild-rebrand/guides/)。

<a id="choosing-a-deep-analysis-provider"></a>

原生反編譯需要選擇一個支援目標格式和主機作業系統的提供者。請參閱[選擇深度分析提供者](../reference/supported-targets.md#choosing-a-deep-analysis-provider)。已經在用 Ghidra 或 IDA？請參閱[讓 AI 程式設計助手使用 Ghidra 或 IDA](https://businessbuilders.github.io/rebuild-rebrand/guides/ghidra-ida-ai-agent/)。

## 隨附的工具

- **命令列工具。** 在終端機中執行同樣的分析，例如 `rebuild-rebrand analyze-javascript-application /path/to/app --json`。請參閱 [CLI 與 Evidence 指南](../getting-started/cli.md)。
- **供程式設計助手練習的環境。** 為錄製的網頁工作階段或 Linux 桌面應用程式建立本機副本，讓程式設計助手練習任務並檢查結果。請參閱[用 R&R 建立 RL 環境](../agent-environments-quickstart.md)。

## 常見問題

想知道是否需要 Hopper、應用程式會不會被上傳，或者出了問題該怎麼辦？[FAQ](https://businessbuilders.github.io/rebuild-rebrand/faq/) 裡有答案。其他問題請建立 [GitHub issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues)。

## 文件

先從網站上的[實例指南](https://businessbuilders.github.io/rebuild-rebrand/guides/)開始。需要確切的選項、先決條件和結果約定時：

- [安裝與設定](../getting-started/installation.md)：程式設計助手註冊、提供者設定、更新和解除安裝。
- [就緒檢查與疑難排解](../getting-started/installation.md#check-readiness-for-your-task)：診斷某個程式設計助手或分析引擎。
- [CLI 與 Evidence](../getting-started/cli.md)：命令、提供者選擇、快照、匯入/匯出和結束狀態。
- [MCP 約定](../reference/mcp-contracts.md)和[程式設計助手提示詞](../getting-started/mcp-prompts.md)：工具結果、工作階段和引導式調查。
- [工具目錄](../reference/mcp-contracts.md#generated-catalog)：自動產生的工具、提供者和 CLI 命令清單。

請透過 [SECURITY.md](../../SECURITY.md) 回報安全性漏洞。

## 以 REA 為基礎

Rebuild & Rebrand 是一個獨立發行版，以 [REA](https://github.com/morluto/rea) 為基礎打造——REA 是由 [morluto](https://github.com/morluto) 開發、以 MIT 授權條款發布的開源軟體分析工具。它建置自 REA 提交 `a8cfec48ca3761c1a8f73f336d2f784d07032c6e`（版本 7.1.0）。

Rebuild & Rebrand 由 [Business Builders](https://github.com/BusinessBuilders) 維護。它與 REA 專案沒有隸屬關係，也未獲得 REA 專案的認可。

- [UPSTREAM.md](../../UPSTREAM.md)： 原始專案、確切的基準提交，以及如何合併 REA 之後的更新。
- [REBRANDING.md](../../REBRANDING.md)： 相對 REA 改了什麼、為保持相容保留了什麼，以及如何再次變更產品名稱。

## 參與貢獻

歡迎你一起改進 R&R！[建立 issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues) 回報 bug 或建議新功能，或者[送出 pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls) 改進程式碼或文件。開發環境和檢查請見 [CONTRIBUTING.md](../../CONTRIBUTING.md)，驗證流程請見[測試指南](../development/testing.md)。

R&R 的存在，要感謝每一位打造、測試和改進 REA 的人。

<a href="https://businessbuilders.github.io/rebuild-rebrand/contributors/">
  <img src="../../website/public/contributors/avatars.png" alt="REA 貢獻者" />
</a>

## 免責聲明

負責任使用的指引請見 [DISCLAIMER.md](../../DISCLAIMER.md)。

本專案對於非法或未經授權使用的立場，適用於 R&R 的所有版本、散布管道和平台；每份副本都保留其適用的授權條款。

R&R 用於合法的研究、教育、互通性、軟體保存，以及分析你擁有或獲准檢查的軟體。

## 授權條款

[MIT](../../LICENSE)

R&R 撰寫的程式碼採用 MIT 授權條款。第三方素材保留各自的授權條款和著作權聲明；相依套件清單、保留的授權條款全文和外部工具條款請見[第三方聲明](../../THIRD_PARTY_NOTICES.md)。

**你必須合法取得並獲授權使用商業工具**，包括 IDA Pro / Hex-Rays 反編譯器、Hopper 和 JEB，並遵守其適用的授權條款。R&R 不授予任何工具授權、金鑰或啟用權利。試用版和展示版仍受廠商條款約束，包括對使用者、功能、自動化和輸出分享的限制。破解版、遭竊金鑰、未經授權的金鑰分享以及規避授權限制均不被允許。本指引不修改 MIT 授權條款或第三方授權條款。
