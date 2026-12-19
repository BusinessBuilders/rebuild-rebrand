<div align="center">

<img src="../assets/rebuild-rebrand-logo.png" alt="Rebuild & Rebrand-এর লোগো: নামের ওপরে R&R মনোগ্রাম" width="200">

# Rebuild & Rebrand

**Understand. Reimagine. Rebuild.**

পছন্দের কোনো ফিচার দেখেছেন? বাইনারি স্তর পর্যন্ত বুঝে নিন সেটি কীভাবে কাজ করে।<br />
আপনার কোডিং এজেন্টকে কোনো অ্যাপ, গেম বা ওয়েবসাইট নিয়ে জিজ্ঞেস করুন। R&R তাকে ভেতরে দেখতে,<br />
ফিচারটি কীভাবে কাজ করে তা ব্যাখ্যা করতে, প্রমাণ দেখাতে এবং আপনার প্রজেক্টের জন্য এর একটি সংস্করণ বানাতে দেয়।

[![MIT লাইসেন্স](https://img.shields.io/badge/license-MIT-4F8CFF?style=flat-square)](../../LICENSE)

<sub>[English](../../README.md) · [简体中文](README_zh.md) · [繁體中文](README_zh-TW.md) · [日本語](README_ja.md) · [한국어](README_ko.md) · [Türkçe](README_tr.md) · [Русский](README_ru.md) · [Tiếng Việt](README_vi.md) · [ไทย](README_th.md) · [Deutsch](README_de.md) · [Español](README_es.md) · [Français](README_fr.md) · [Українська](README_uk.md) · [Polski](README_pl.md) · [Português (Brasil)](README_pt-BR.md) · [العربية](README_ar.md) · [فارسی](README_fa.md) · [Bahasa Indonesia](README_id.md) · [Italiano](README_it.md) · [Ελληνικά](README_el.md) · [മലയാളം](README_ml.md) · [Roman Urdu](README_ur-Latn.md) · [Română](README_ro.md) · [Български](README_bg.md) · [हिन्दी](README_hi.md) · [Nederlands](README_nl.md) · **বাংলা**</sub>

<a href="../../INSTALL.md"><img alt="শুরু করুন" src="https://img.shields.io/badge/Get%20started-4F8CFF?style=for-the-badge" height="40"></a> <a href="https://github.com/BusinessBuilders/rebuild-rebrand"><img alt="GitHub-এ দেখুন" src="https://img.shields.io/badge/View%20on%20GitHub-23262D?style=for-the-badge&logo=github&logoColor=white" height="40"></a>

<br />

<img src="../assets/readme/hero.jpg" alt="আপনার কোডিং এজেন্ট R&R-কে জিজ্ঞেস করছে /usr/bin/true কী করে। R&R প্রোগ্রামটি Hopper-এ খোলে, 0x100000368 ঠিকানায় এন্ট্রি পয়েন্ট খুঁজে পায় এবং দুটি ইনস্ট্রাকশন দেখায়: mov w0, #0x0 ও ret। প্রোগ্রামটি সফলতা জানিয়ে বন্ধ হয়।" width="1000" />

<sub>একটি এজেন্টের জন্য R&R Hopper-এ একটি আসল প্রোগ্রাম খুলছে। উত্তরের সঙ্গে আসে এর পেছনের ইনস্ট্রাকশনগুলো।</sub>

</div>

## R&R কী করে

কোনো অ্যাপে এমন একটি ফিচার দেখেছেন যা নিজের প্রোডাক্টে চান? আপনার এজেন্টকে
R&R দিয়ে সেটি খতিয়ে দেখতে বলুন। এজেন্ট সোর্স কোড ছাড়াই অ্যাপটি পরীক্ষা
করতে, ফিচারটি কীভাবে কাজ করে তা ব্যাখ্যা করতে, প্রমাণ দেখাতে এবং আপনার
প্রজেক্টের জন্য এর একটি সংস্করণ বানাতে পারে।

R&R আপনার এজেন্টকে নেটিভ বাইনারি, JavaScript ও Electron অ্যাপ, .NET
অ্যাসেম্বলি, Android অ্যাপ, ফার্মওয়্যার, ওয়েবসাইট এবং রেকর্ড করা রানটাইম ও
নেটওয়ার্ক কার্যকলাপ পরীক্ষার টুলের সঙ্গে যুক্ত করে। একই টুল আপনি টার্মিনাল
থেকেও ব্যবহার করতে পারেন। বিশ্লেষণ চলে আপনার কম্পিউটারেই, আর ফলাফলে প্রতিটি
সিদ্ধান্তের পেছনের প্রমাণ ও সীমাবদ্ধতা থাকে।

## ইনস্টল

`rebuild-rebrand` npm প্যাকেজ এখনো প্রকাশিত হয়নি, তাই আপাতত R&R সোর্স থেকে
ইনস্টল হয়। [Node.js](https://nodejs.org/) ও git ইনস্টল থাকলে এটি build করুন
এবং `rebuild-rebrand` কমান্ডটি আপনার `PATH`-এ রাখুন:

```bash
git clone https://github.com/BusinessBuilders/rebuild-rebrand.git
cd rebuild-rebrand
npm ci --include=dev
npm run build:cached
npm link
```

তারপর যে প্রজেক্ট বিশ্লেষণ করতে চান তার বাইরের একটি বিশ্বস্ত ফোল্ডার থেকে
`rebuild-rebrand setup` চালান। আপনার এজেন্ট বেছে নিন, setup পরিকল্পনা অনুমোদন
করুন, তারপর এজেন্ট রিস্টার্ট করুন। Setup আগে আপনার বর্তমান কনফিগারেশনের
ব্যাকআপ নেয়। নেটিভ বিশ্লেষণে Hopper, Ghidra, IDA বা Kuna ব্যবহার করা যায়,
যদি এর কোনোটি আপনার থাকে; জিজ্ঞেস করার পর setup আপনার হয়ে Hopper ইনস্টল
করে দিতে পারে। এরপর
[আপনার প্রথম অনুসন্ধান](https://businessbuilders.github.io/rebuild-rebrand/first-investigation/) শুরু করুন।

[INSTALL.md](../../INSTALL.md)-এ প্রতিটি ধাপ, ঐচ্ছিক বিশ্লেষণ টুল, আপডেট ও
অপসারণের বিবরণ আছে। R&R শুধু এই repository থেকেই নিন।

আগে কখনো এআই এজেন্ট ব্যবহার করেননি?
[নতুনদের গাইড](https://businessbuilders.github.io/rebuild-rebrand/guides/new-to-ai-agents/) দিয়ে শুরু করুন।
শব্দটি নতুন লাগছে? পড়ুন [সফটওয়্যার বিশ্লেষণ কী](https://businessbuilders.github.io/rebuild-rebrand/guides/what-is-software-analysis/)।

Setup [সমর্থিত এজেন্টগুলোর](../getting-started/installation.md#supported-agents) সঙ্গে কাজ করে;
লোকাল MCP সার্ভার সমর্থন করে এমন অন্য এজেন্টরা
[ম্যানুয়াল রেজিস্ট্রেশন](../getting-started/installation.md#mcp-registry) ব্যবহার করতে পারে।
[ইনস্টলেশন গাইডে](../getting-started/installation.md) আপডেট ও সমস্যা
সমাধানের কথাও আছে।

## উদাহরণ

প্রতিটি উদাহরণ এজেন্টের কাছে একটি প্রশ্ন দিয়ে শুরু হয়। R&R কী প্রমাণ ফেরত
দিয়েছে এবং ফলাফল কীভাবে যাচাই করা হয়েছে তা দেখতে কেস স্টাডি পড়ুন।

### ডাইনোসর গেম: দৌড়ের গতি বদলান

<a href="https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/"><img src="../assets/readme/dino.jpg" alt="নতুন করে বানানো ডাইনোসর গেম লাফের মাঝখানে, একটি গতির স্লাইডারসহ, পাশে এজেন্টের উত্তর: গতি 6 থেকে শুরু হয় এবং 13-এর নিচে থাকা পর্যন্ত প্রতি আপডেটে 0.001 করে বাড়ে।" width="800" /></a>

যে নিয়মে গেমটি দ্রুত হয় তা খুঁজুন, তারপর একটি গতির স্লাইডারসহ গেমটি নতুন
করে বানান। [নতুন করে বানানো গেমটি খেলুন](https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/)

### Notion: পেজ থেকে ক্লিপবোর্ড পর্যন্ত একটি কপি অনুসরণ করুন

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/"><img src="../assets/readme/notion.jpg" alt="Notion-এর কপি অ্যাকশনের পথ, পেজ থেকে preload ও main process হয়ে Electron-এর ক্লিপবোর্ড পর্যন্ত, notion:clipboard:write চ্যানেলে যুক্ত।" width="800" /></a>

Notion-এর ডেস্কটপ অ্যাপ কীভাবে টেক্সট ও HTML কপি করে, প্রতিটি ধাপের কোডসহ
ধাপে ধাপে অনুসরণ করুন। [কেস স্টাডি পড়ুন](https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/)

### Aegis: একটি Android অ্যাপের লগইন কোড নতুন করে বানান

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/"><img src="../assets/readme/aegis.jpg" alt="একটি ডেমো যা ঘড়ির সময়কে 30 সেকেন্ডের একটি ব্লক ও ছয় অঙ্কের একটি কোডে বদলায়, পাশে এজেন্টের উত্তর: অ্যাপটি ব্লক নম্বরকে অ্যাকাউন্ট কি-এর সঙ্গে মেশায়।" width="800" /></a>

Aegis অথেনটিকেটর কীভাবে ছয় অঙ্কের লগইন কোড বানায় তা খুঁজুন, তারপর এমন একটি
ঘড়িসহ হিসাবটি নতুন করে বানান যা আপনি সরাতে পারবেন। [কেস স্টাডি পড়ুন](https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/)

### DX-Ball: একটি গেমের সাউন্ড প্যানিং উদ্ধার করুন

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/"><img src="../assets/readme/dx-ball.jpg" alt="DX-Ball-এর সাউন্ড-প্যান হিসাব, 0x00406400 ঠিকানার ফাংশন থেকে রক্ষণাবেক্ষণ করা C কোড পর্যন্ত, যা 3,205টি মূল কেসের সঙ্গে যাচাই করা।" width="800" /></a>

একটি ইটের অবস্থান কীভাবে ঠিক করে আঘাতের শব্দ কোন দিক থেকে শুনবেন, তা উদ্ধার
করুন এবং নতুন করে বানানো C কোড 3,205টি কেসে মূলটির সঙ্গে মিলিয়ে দেখুন।
[কেস স্টাডি পড়ুন](https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/) ·
[পুনর্গঠনের repository](https://github.com/N0zoM1z0/dx-ball), N0zoM1z0-এর

### CTF: একটি ফ্ল্যাগ চেকার সমাধান করুন

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/"><img src="../assets/readme/ctf.jpg" alt="ফ্ল্যাগ চেকারের একটি মাস্ক একটিমাত্র অবস্থান বেছে নিচ্ছে, পাশে এজেন্টের উত্তর: 26টি মাস্ক 26টি সমীকরণ দেয়, আর সেগুলো সমাধান করলে ফ্ল্যাগ পাওয়া যায়।" width="800" /></a>

DownUnderCTF-এর masked squares চ্যালেঞ্জের যাচাইগুলো খুঁজুন, সেগুলোকে
সমীকরণে রূপ দিন এবং মূল প্রোগ্রাম দিয়ে ফ্ল্যাগটি নিশ্চিত করুন।
[কেস স্টাডি পড়ুন](https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/)

### TH04: একটি DOS গেমের বুলেট বলয় উদ্ধার করুন

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/"><img src="../assets/readme/th04.jpg" alt="16টি বুলেটের দুটি বলয়, একটি স্থির আর অন্যটি খেলোয়াড়ের দিকে তাক করা, বুলেটগুলোর মাঝে 16 কোণ-একক ব্যবধান।" width="800" /></a>

PC-98 গেমটি কীভাবে একটি বলয়ের বুলেটগুলো সাজায় এবং খেলোয়াড়ের দিকে তাক
করে তা খুঁজুন। [কেস স্টাডি পড়ুন](https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/) ·
[পুনর্গঠনের repository](https://github.com/N0zoM1z0/th04), N0zoM1z0-এর

[সব কেস স্টাডি দেখুন](https://businessbuilders.github.io/rebuild-rebrand/showcase/)

আকর্ষণীয় কিছুতে R&R ব্যবহার করেছেন? টার্গেট, আপনার প্রশ্ন এবং যা পেয়েছেন তা
একটি [issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues) বা
[pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls)-এ শেয়ার করুন।

## R&R কীভাবে কাজ করে

1. **আপনি জিজ্ঞেস করেন**: আপনার কম্পিউটারের কোনো অ্যাপ, গেম বা ওয়েবসাইট
   নিয়ে আপনার এজেন্টকে।
2. **R&R ভেতরে দেখে**: আপনার এজেন্টের হয়ে, Hopper, Ghidra বা IDA-র মতো টুল
   দিয়ে, এবং ফিচারের পেছনের কোড খুঁজে পায়।
3. **আপনার এজেন্ট প্রমাণ পড়ে**: কোড, সেটি কোথায় ব্যবহার হয়, আর কী এখনো
   অজানা। সে R&R-কে পরের প্রশ্নও করতে পারে।
4. **আপনার এজেন্ট যা শিখেছে তা কাজে লাগায়**: ফিচারটি ব্যাখ্যা করতে, অথবা
   আপনার প্রজেক্টের জন্য এর একটি সংস্করণ বানিয়ে পরীক্ষা করতে।

এজেন্টরা MCP-র মাধ্যমে R&R-এর সঙ্গে যুক্ত হয়, আর কমান্ড-লাইন টুল একই ধাপগুলো
চালায়।

<a id="current-status"></a>

## আপনি কী কী বিশ্লেষণ করতে পারেন

R&R নেটিভ বাইনারি, JavaScript ও Electron অ্যাপ, ওয়েবসাইট, .NET অ্যাসেম্বলি,
Android অ্যাপ, ফার্মওয়্যার এবং রেকর্ড করা রানটাইম ও নেটওয়ার্ক কার্যকলাপ
কভার করে। দেখুন
[সমর্থিত টার্গেট ও প্রয়োজনীয়তা](../reference/supported-targets.md)
এবং [গাইডগুলো](https://businessbuilders.github.io/rebuild-rebrand/guides/)।

<a id="choosing-a-deep-analysis-provider"></a>

নেটিভ decompilation-এর জন্য এমন একটি provider বেছে নিন যা আপনার টার্গেটের
ফরম্যাট ও হোস্ট OS সমর্থন করে। দেখুন [গভীর বিশ্লেষণের provider বেছে নেওয়া](../reference/supported-targets.md#choosing-a-deep-analysis-provider)।
আগে থেকেই Ghidra বা IDA ব্যবহার করেন? দেখুন [এআই এজেন্টের সঙ্গে Ghidra বা IDA ব্যবহার](https://businessbuilders.github.io/rebuild-rebrand/guides/ghidra-ida-ai-agent/)।

## সঙ্গে আরও যা আছে

- **একটি কমান্ড-লাইন টুল।** একই বিশ্লেষণ টার্মিনাল থেকে চালান, যেমন
  `rebuild-rebrand analyze-javascript-application /path/to/app --json`।
  দেখুন [CLI ও Evidence গাইড](../getting-started/cli.md)।
- **এজেন্টদের অনুশীলনের পরিবেশ।** একটি রেকর্ড করা ওয়েব সেশন বা একটি Linux
  ডেস্কটপ অ্যাপের লোকাল কপি বানান, যাতে এজেন্ট কোনো কাজ অনুশীলন করে নিজের
  ফলাফল যাচাই করতে পারে। দেখুন
  [R&R দিয়ে RL এনভায়রনমেন্ট তৈরি](../agent-environments-quickstart.md)।

## প্রশ্ন

ভাবছেন Hopper লাগবে কি না, আপনার অ্যাপ কোথাও আপলোড হয় কি না, বা কিছু ভেঙে
গেলে কী করবেন? [প্রায়ই জিজ্ঞাসিত প্রশ্নে](https://businessbuilders.github.io/rebuild-rebrand/faq/)
উত্তর আছে। অন্য যেকোনো বিষয়ে একটি
[GitHub issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues) খুলুন।

## ডকুমেন্টেশন

ওয়েবসাইটের [হাতে-কলমে গাইড](https://businessbuilders.github.io/rebuild-rebrand/guides/) দিয়ে শুরু করুন।
সঠিক অপশন, পূর্বশর্ত ও ফলাফলের চুক্তির জন্য:

- [ইনস্টলেশন ও setup](../getting-started/installation.md): এজেন্ট রেজিস্ট্রেশন, provider কনফিগারেশন, আপডেট ও আনইনস্টল।
- [প্রস্তুতি ও সমস্যা সমাধান](../getting-started/installation.md#check-readiness-for-your-task): একটি এজেন্ট বা বিশ্লেষণ ইঞ্জিনের সমস্যা নির্ণয়।
- [CLI ও Evidence](../getting-started/cli.md): কমান্ড, provider নির্বাচন, স্ন্যাপশট, ইমপোর্ট/এক্সপোর্ট ও exit status।
- [MCP চুক্তি](../reference/mcp-contracts.md) ও [এজেন্ট প্রম্পট](../getting-started/mcp-prompts.md): টুলের ফলাফল, সেশন ও নির্দেশিত অনুসন্ধান।
- [টুল ক্যাটালগ](../reference/mcp-contracts.md#generated-catalog): টুল, provider ও CLI কমান্ডের স্বয়ংক্রিয়ভাবে তৈরি তালিকা।

নিরাপত্তা দুর্বলতার খবর দিন [SECURITY.md](../../SECURITY.md)-এর মাধ্যমে।

## REA-এর ভিত্তিতে

Rebuild & Rebrand একটি স্বাধীন ডিস্ট্রিবিউশন, যা তৈরি হয়েছে
[REA](https://github.com/morluto/rea) থেকে — [morluto](https://github.com/morluto)-এর
ওপেন-সোর্স সফটওয়্যার-বিশ্লেষণ টুল, যা MIT লাইসেন্সের অধীনে প্রকাশিত। এটি REA-এর
কমিট `a8cfec48ca3761c1a8f73f336d2f784d07032c6e` (সংস্করণ 7.1.0) থেকে তৈরি।

Rebuild & Rebrand রক্ষণাবেক্ষণ করে
[Business Builders](https://github.com/BusinessBuilders)। এটি REA প্রজেক্টের
সঙ্গে যুক্ত নয় এবং REA প্রজেক্টের অনুমোদিতও নয়।

- [UPSTREAM.md](../../UPSTREAM.md): মূল প্রজেক্ট, ঠিক কোন কমিট থেকে এটি তৈরি, এবং REA-এর পরের পরিবর্তনগুলো কীভাবে মার্জ করবেন।
- [REBRANDING.md](../../REBRANDING.md): REA থেকে কী বদলেছে, সামঞ্জস্য রাখতে কী একই রাখা হয়েছে, এবং প্রোডাক্টের নাম আবার কীভাবে বদলাবেন।

## অবদান রাখুন

R&R-এ আপনার সাহায্য পেলে আমরা খুশি হব! বাগ জানাতে বা ফিচারের প্রস্তাব দিতে
[একটি issue খুলুন](https://github.com/BusinessBuilders/rebuild-rebrand/issues), অথবা কোড বা ডকুমেন্টেশন
উন্নত করতে [একটি pull request পাঠান](https://github.com/BusinessBuilders/rebuild-rebrand/pulls)।
ডেভেলপমেন্ট setup ও যাচাইয়ের জন্য [CONTRIBUTING.md](../../CONTRIBUTING.md) এবং
যাচাইয়ের ধাপগুলোর জন্য [টেস্টিং গাইড](../development/testing.md) দেখুন।

যাঁরা REA বানিয়েছেন, পরীক্ষা করেছেন ও উন্নত করেছেন, তাঁদের সবার জন্যই R&R আছে।

<a href="https://businessbuilders.github.io/rebuild-rebrand/contributors/">
  <img src="../../website/public/contributors/avatars.png" alt="REA-এর অবদানকারীরা" />
</a>

## দায়মুক্তি

দায়িত্বশীল ব্যবহারের নির্দেশনার জন্য [DISCLAIMER.md](../../DISCLAIMER.md) দেখুন।

অবৈধ বা অননুমোদিত ব্যবহার নিয়ে প্রজেক্টের অবস্থান R&R-এর সব সংস্করণ,
বিতরণ চ্যানেল ও প্ল্যাটফর্মে প্রযোজ্য; প্রতিটি কপি তার প্রযোজ্য লাইসেন্স
বজায় রাখে।

R&R বৈধ গবেষণা, শিক্ষা, আন্তঃকার্যক্ষমতা, সফটওয়্যার সংরক্ষণ এবং আপনার মালিকানাধীন
বা পরীক্ষার অনুমতি থাকা সফটওয়্যার বিশ্লেষণের জন্য।

## লাইসেন্স

[MIT](../../LICENSE)

R&R-এর জন্য লেখা কোড MIT লাইসেন্সের অধীনে। তৃতীয় পক্ষের উপকরণ নিজস্ব
লাইসেন্স ও কপিরাইট নোটিশ বজায় রাখে; ডিপেন্ডেন্সির তালিকা, সংরক্ষিত
লাইসেন্স টেক্সট ও বাহ্যিক টুলের শর্তের জন্য
[তৃতীয় পক্ষের নোটিশ](../../THIRD_PARTY_NOTICES.md) দেখুন।

**বাণিজ্যিক টুল আপনাকে বৈধভাবে সংগ্রহ করতে হবে এবং সেগুলো ব্যবহারের অনুমতি
থাকতে হবে**, যার মধ্যে আছে IDA Pro / Hex-Rays decompiler, Hopper ও JEB, তাদের
প্রযোজ্য লাইসেন্স অনুযায়ী। R&R কোনো টুলের লাইসেন্স, কি বা অ্যাক্টিভেশনের
অধিকার দেয় না। ট্রায়াল ও ডেমো সংস্করণ বিক্রেতার শর্তের অধীন থাকে, যার মধ্যে
ব্যবহারকারী, ফিচার, অটোমেশন ও আউটপুট শেয়ারিংয়ের বিধিনিষেধও আছে। ক্র্যাক করা
কপি, চুরি করা কি, অননুমোদিতভাবে কি শেয়ার করা এবং লাইসেন্সের বিধিনিষেধ এড়িয়ে
যাওয়া অনুমোদিত নয়। এই নির্দেশনা MIT বা তৃতীয় পক্ষের লাইসেন্সে কোনো পরিবর্তন
আনে না।
