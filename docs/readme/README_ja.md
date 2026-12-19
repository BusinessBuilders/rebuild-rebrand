<div align="center">

<img src="../assets/rebuild-rebrand-logo.png" alt="Rebuild & Rebrand のロゴ：名前の上に R&R のモノグラム" width="200">

# Rebuild & Rebrand

**Understand. Reimagine. Rebuild.**

気に入った機能を見つけたら、その仕組みをバイナリのレベルまで理解する。<br />
アプリやゲーム、ウェブサイトについて、コーディングエージェントに質問しましょう。R&R を使うとエージェントが中身を調べ、<br />
機能の仕組みを説明し、根拠を示したうえで、あなたのプロジェクト向けに同じような機能を作れます。

[![MIT ライセンス](https://img.shields.io/badge/license-MIT-4F8CFF?style=flat-square)](../../LICENSE)

<sub>[English](../../README.md) · [简体中文](README_zh.md) · [繁體中文](README_zh-TW.md) · **日本語** · [한국어](README_ko.md) · [Türkçe](README_tr.md) · [Русский](README_ru.md) · [Tiếng Việt](README_vi.md) · [ไทย](README_th.md) · [Deutsch](README_de.md) · [Español](README_es.md) · [Français](README_fr.md) · [Українська](README_uk.md) · [Polski](README_pl.md) · [Português (Brasil)](README_pt-BR.md) · [العربية](README_ar.md) · [فارسی](README_fa.md) · [Bahasa Indonesia](README_id.md) · [Italiano](README_it.md) · [Ελληνικά](README_el.md) · [മലയാളം](README_ml.md) · [Roman Urdu](README_ur-Latn.md) · [Română](README_ro.md) · [Български](README_bg.md) · [हिन्दी](README_hi.md) · [Nederlands](README_nl.md) · [বাংলা](README_bn.md)</sub>

<a href="../../INSTALL.md"><img alt="はじめる" src="https://img.shields.io/badge/Get%20started-4F8CFF?style=for-the-badge" height="40"></a> <a href="https://github.com/BusinessBuilders/rebuild-rebrand"><img alt="GitHub で見る" src="https://img.shields.io/badge/View%20on%20GitHub-23262D?style=for-the-badge&logo=github&logoColor=white" height="40"></a>

<br />

<img src="../assets/readme/hero.jpg" alt="コーディングエージェントが R&R に /usr/bin/true が何をするのかを尋ねます。R&R は Hopper でそれを開き、0x100000368 にあるエントリポイントを見つけて、mov w0, #0x0 と ret の 2 つの命令を示します。プログラムは成功を返して終了します。" width="1000" />

<sub>R&R がエージェントのために実際のプログラムを Hopper で開いているところ。答えには、その根拠となる命令が添えられています。</sub>

</div>

## R&R でできること

アプリで見かけた機能を、自分の製品にも取り入れたいと思ったことはありませんか？エージェントに R&R で調べてもらいましょう。ソースコードがなくてもアプリを調べ、機能の仕組みを説明し、根拠を示したうえで、あなたのプロジェクト向けに同じような機能を作れます。

R&R はエージェントを調査用のツールにつなぎ、ネイティブバイナリ、JavaScript や Electron のアプリ、.NET アセンブリ、Android アプリ、ファームウェア、ウェブサイト、記録した実行時やネットワークの動作を調べられるようにします。同じツールをターミナルからも使えます。解析はあなたのコンピューター上で行われ、結果には各結論を裏付ける根拠と制限事項が含まれます。

## インストール

`rebuild-rebrand` の npm パッケージはまだ公開されていないため、現在 R&R はソースからインストールします。[Node.js](https://nodejs.org/) と git を用意したら、ビルドして `rebuild-rebrand` コマンドを `PATH` に追加します。

```bash
git clone https://github.com/BusinessBuilders/rebuild-rebrand.git
cd rebuild-rebrand
npm ci --include=dev
npm run build:cached
npm link
```

次に、解析する予定のプロジェクトの外にある信頼できるフォルダーで `rebuild-rebrand setup` を実行します。エージェントを選び、セットアップの計画を承認してから、エージェントを再起動してください。セットアップは既存の設定を先にバックアップします。ネイティブ解析には、手元にあれば Hopper、Ghidra、IDA、Kuna のいずれかを使えます。確認のうえで、セットアップが Hopper をインストールすることもできます。その後は[はじめての調査](https://businessbuilders.github.io/rebuild-rebrand/first-investigation/)に進みましょう。

各手順、任意の解析ツール、更新と削除については [INSTALL.md](../../INSTALL.md) で説明しています。R&R は必ずこのリポジトリから入手してください。

AI エージェントを使ったことがない方は、[初心者向けガイド](https://businessbuilders.github.io/rebuild-rebrand/guides/new-to-ai-agents/)から始めましょう。この言葉がはじめての方は、[ソフトウェア解析とは？](https://businessbuilders.github.io/rebuild-rebrand/guides/what-is-software-analysis/)をどうぞ。

セットアップは[対応エージェント](../getting-started/installation.md#supported-agents)で使えます。ローカルの MCP サーバーに対応するほかのエージェントでは、[手動登録](../getting-started/installation.md#mcp-registry)を利用できます。更新とトラブル対処は[インストールガイド](../getting-started/installation.md)でも扱っています。

## 事例紹介

どの例も、エージェントへの 1 つの質問から始まります。ケーススタディを読むと、R&R が返した根拠と、結果をどう確かめたかがわかります。

### 恐竜ゲーム：走る速さを変える

<a href="https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/"><img src="../assets/readme/dino.jpg" alt="速度スライダー付きで再構築した恐竜ゲームがジャンプしている様子と、エージェントの答え：速度は 6 から始まり、13 未満のあいだは更新ごとに 0.001 ずつ増えます。" width="800" /></a>

ゲームが速くなるルールを見つけ、速度スライダー付きで再構築します。
[再構築したゲームで遊ぶ](https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/)

### Notion：ページからクリップボードまでのコピーを追う

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/"><img src="../assets/readme/notion.jpg" alt="Notion のコピー操作の流れ。ページからプリロードとメインプロセスを経て Electron のクリップボードに至り、notion:clipboard:write チャネルでつながっています。" width="800" /></a>

Notion のデスクトップアプリがテキストと HTML をコピーする流れを、各ステップのコードとともに一歩ずつたどります。[ケーススタディを読む](https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/)

### Aegis：Android アプリのログインコードを再構築する

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/"><img src="../assets/readme/aegis.jpg" alt="時計の時刻を 30 秒単位のブロックと 6 桁のコードに変換するデモと、エージェントの答え：アプリはブロック番号とアカウントの鍵を組み合わせて計算します。" width="800" /></a>

Aegis 認証アプリが 6 桁のログインコードを作る仕組みを調べ、動かせる時計を使ってその計算を再構築します。[ケーススタディを読む](https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/)

### DX-Ball：ゲームの音の左右配置を復元する

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/"><img src="../assets/readme/dx-ball.jpg" alt="DX-Ball の音の左右配置の計算。0x00406400 の関数から、元のゲームの 3,205 ケースと照合した保守しやすい C コードまで。" width="800" /></a>

ブロックの位置によって当たった音が左右のどこから聞こえるかが決まる仕組みを復元し、再構築した C コードを元のゲームと 3,205 ケースで照合します。
[ケーススタディを読む](https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/) ·
N0zoM1z0 による[再構築リポジトリ](https://github.com/N0zoM1z0/dx-ball)

### CTF：フラグチェッカーを解く

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/"><img src="../assets/readme/ctf.jpg" alt="フラグチェッカーのマスクの 1 つが 1 か所だけを選んでいる様子と、エージェントの答え：26 個のマスクから 26 個の方程式が得られ、それを解くとフラグになります。" width="800" /></a>

DownUnderCTF の masked squares 問題にあるチェックを見つけ、方程式に変換し、元のプログラムでフラグを確かめます。
[ケーススタディを読む](https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/)

### TH04：DOS ゲームのリング状の弾を復元する

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/"><img src="../assets/readme/th04.jpg" alt="16 発の弾からなるリングが 2 つ。1 つは固定、もう 1 つはプレイヤーを狙っており、弾は 16 角度単位ずつ離れています。" width="800" /></a>

この PC-98 ゲームが弾のリングをどのような間隔で並べ、プレイヤーに狙いを定めるのかを調べます。
[ケーススタディを読む](https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/) ·
N0zoM1z0 による[再構築リポジトリ](https://github.com/N0zoM1z0/th04)

[すべてのケーススタディを見る](https://businessbuilders.github.io/rebuild-rebrand/showcase/)

R&R で面白いものを調べましたか？対象、質問、わかったことを添えて、[issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues) または [pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls) で共有してください。

## R&R の仕組み

1. **あなたが質問する**：自分のコンピューターにあるアプリ、ゲーム、ウェブサイトについて、エージェントに尋ねます。
2. **R&R が中身を調べる**：Hopper、Ghidra、IDA などのツールを使ってエージェントの代わりに調べ、機能の裏にあるコードを見つけます。
3. **エージェントが根拠を読む**：コード、それが使われている場所、まだわかっていないことを確認します。R&R に追加の質問もできます。
4. **エージェントが学んだことを活かす**：機能を説明したり、あなたのプロジェクト向けのバージョンを作ってテストしたりします。

エージェントは MCP を通じて R&R に接続し、コマンドラインツールでも同じ手順を実行できます。

<a id="current-status"></a>

## 解析できるもの

R&R は、ネイティブバイナリ、JavaScript や Electron のアプリ、ウェブサイト、.NET アセンブリ、Android アプリ、ファームウェア、記録した実行時やネットワークの動作を扱います。[対応する対象と要件](../reference/supported-targets.md)と[ガイド](https://businessbuilders.github.io/rebuild-rebrand/guides/)をご覧ください。

<a id="choosing-a-deep-analysis-provider"></a>

ネイティブの逆コンパイルには、対象の形式とホスト OS に対応したプロバイダーを選びます。[詳細解析プロバイダーの選び方](../reference/supported-targets.md#choosing-a-deep-analysis-provider)をご覧ください。すでに Ghidra や IDA を使っている場合は、[AI エージェントで Ghidra や IDA を使う](https://businessbuilders.github.io/rebuild-rebrand/guides/ghidra-ida-ai-agent/)をご覧ください。

## そのほかの機能

- **コマンドラインツール。** 同じ解析をターミナルから実行できます。例：`rebuild-rebrand analyze-javascript-application /path/to/app --json`。[CLI と Evidence のガイド](../getting-started/cli.md)をご覧ください。
- **エージェント向けの練習環境。** 記録したウェブセッションや Linux のデスクトップアプリのローカルコピーを作り、エージェントがタスクを練習して結果を確かめられるようにします。[R&R で RL 環境を構築する](../agent-environments-quickstart.md)をご覧ください。

## 質問

Hopper が必要か、アプリがアップロードされるのか、問題が起きたらどうすればよいか、気になりますか？答えは [FAQ](https://businessbuilders.github.io/rebuild-rebrand/faq/) にあります。そのほかのことは [GitHub issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues) を作成してください。

## ドキュメント

まずはウェブサイトの[実践ガイド](https://businessbuilders.github.io/rebuild-rebrand/guides/)から始めましょう。正確なオプション、前提条件、結果の仕様については次をご覧ください。

- [インストールとセットアップ](../getting-started/installation.md)：エージェントの登録、プロバイダーの設定、更新とアンインストール。
- [準備状況の確認とトラブル対処](../getting-started/installation.md#check-readiness-for-your-task)：1 つのエージェントや解析エンジンを診断します。
- [CLI と Evidence](../getting-started/cli.md)：コマンド、プロバイダーの選択、スナップショット、インポート/エクスポート、終了ステータス。
- [MCP の仕様](../reference/mcp-contracts.md)と[エージェント用プロンプト](../getting-started/mcp-prompts.md)：ツールの結果、セッション、ガイド付きの調査。
- [ツールカタログ](../reference/mcp-contracts.md#generated-catalog)：自動生成されたツール、プロバイダー、CLI コマンドの一覧。

脆弱性は [SECURITY.md](../../SECURITY.md) の手順で報告してください。

## REA をもとにしたプロジェクト

Rebuild & Rebrand は、[morluto](https://github.com/morluto) が開発し MIT ライセンスで公開しているオープンソースのソフトウェア解析ツール [REA](https://github.com/morluto/rea) をもとにした、独立したディストリビューションです。REA のコミット `a8cfec48ca3761c1a8f73f336d2f784d07032c6e`（バージョン 7.1.0）から構築されています。

Rebuild & Rebrand は [Business Builders](https://github.com/BusinessBuilders) が保守しています。REA プロジェクトとの提携関係はなく、REA プロジェクトの承認も受けていません。

- [UPSTREAM.md](../../UPSTREAM.md)： 元のプロジェクト、ベースにした正確なコミット、REA のその後の変更を取り込む方法。
- [REBRANDING.md](../../REBRANDING.md)： REA から変わった点、互換性のために変えていない点、製品名をもう一度変更する方法。

## コントリビュート

R&R への協力を歓迎します！不具合の報告や機能の提案は [issue を作成](https://github.com/BusinessBuilders/rebuild-rebrand/issues)、コードやドキュメントの改善は [pull request を送信](https://github.com/BusinessBuilders/rebuild-rebrand/pulls)してください。開発環境のセットアップとチェックは [CONTRIBUTING.md](../../CONTRIBUTING.md)、検証の流れは[テストガイド](../development/testing.md)をご覧ください。

R&R があるのは、REA を作り、テストし、改善してきたすべての人のおかげです。

<a href="https://businessbuilders.github.io/rebuild-rebrand/contributors/">
  <img src="../../website/public/contributors/avatars.png" alt="REA のコントリビューター" />
</a>

## 免責事項

責任ある利用のための指針は [DISCLAIMER.md](../../DISCLAIMER.md) をご覧ください。

違法または無許可の利用に関する本プロジェクトの立場は、R&R のすべてのバージョン、配布経路、プラットフォームに適用されます。各コピーには、適用されるライセンスがそのまま保持されます。

R&R は、合法的な研究、教育、相互運用性、ソフトウェアの保存、そしてあなたが所有するか調査を許可されたソフトウェアの解析のためのものです。

## ライセンス

[MIT](../../LICENSE)

R&R のために書かれたコードは MIT ライセンスで提供されます。サードパーティの素材には、それぞれのライセンスと著作権表示が保持されます。依存関係の一覧、保持しているライセンス本文、外部ツールの条件は[サードパーティに関する通知](../../THIRD_PARTY_NOTICES.md)をご覧ください。

**商用ツールは、適法に入手し、使用する権限を得たうえで使ってください**。対象には IDA Pro / Hex-Rays の逆コンパイラー、Hopper、JEB が含まれ、それぞれに適用されるライセンスに従う必要があります。R&R は、ツールのライセンス、キー、アクティベーションの権利を一切付与しません。試用版やデモ版には、ユーザー数、機能、自動化、出力の共有に関する制限を含むベンダーの条件が引き続き適用されます。クラックされたコピー、盗まれたキー、無許可のキー共有、ライセンス制限の回避は認められません。この指針は、MIT ライセンスやサードパーティのライセンスを変更するものではありません。
