<div align="center" dir="rtl">

<img src="../assets/rebuild-rebrand-logo.png" alt="لوگوی Rebuild & Rebrand: تک‌نگاشت R&R بالای نام" width="200">

# Rebuild & Rebrand

**Understand. Reimagine. Rebuild.**

قابلیتی دیده‌اید که از آن خوشتان آمده؟ بفهمید چگونه کار می‌کند، تا سطح باینری.<br />
از ایجنت برنامه‌نویسی خود دربارهٔ یک برنامه، بازی یا وب‌سایت بپرسید. R&R به آن امکان می‌دهد درونش را ببیند،<br />
توضیح دهد قابلیت چگونه کار می‌کند، شواهد را نشان دهد و نسخه‌ای از آن را برای پروژهٔ شما بسازد.

[![مجوز MIT](https://img.shields.io/badge/license-MIT-4F8CFF?style=flat-square)](../../LICENSE)

<sub>[English](../../README.md) · [简体中文](README_zh.md) · [繁體中文](README_zh-TW.md) · [日本語](README_ja.md) · [한국어](README_ko.md) · [Türkçe](README_tr.md) · [Русский](README_ru.md) · [Tiếng Việt](README_vi.md) · [ไทย](README_th.md) · [Deutsch](README_de.md) · [Español](README_es.md) · [Français](README_fr.md) · [Українська](README_uk.md) · [Polski](README_pl.md) · [Português (Brasil)](README_pt-BR.md) · [العربية](README_ar.md) · **فارسی** · [Bahasa Indonesia](README_id.md) · [Italiano](README_it.md) · [Ελληνικά](README_el.md) · [മലയാളം](README_ml.md) · [Roman Urdu](README_ur-Latn.md) · [Română](README_ro.md) · [Български](README_bg.md) · [हिन्दी](README_hi.md) · [Nederlands](README_nl.md) · [বাংলা](README_bn.md)</sub>

<a href="../../INSTALL.md"><img alt="شروع کنید" src="https://img.shields.io/badge/Get%20started-4F8CFF?style=for-the-badge" height="40"></a> <a href="https://github.com/BusinessBuilders/rebuild-rebrand"><img alt="مشاهده در GitHub" src="https://img.shields.io/badge/View%20on%20GitHub-23262D?style=for-the-badge&logo=github&logoColor=white" height="40"></a>

<br />

<img src="../assets/readme/hero.jpg" alt="ایجنت برنامه‌نویسی شما از R&R می‌پرسد /usr/bin/true چه می‌کند. R&R آن را در Hopper باز می‌کند، نقطهٔ ورود را در نشانی 0x100000368 پیدا می‌کند و دو دستور را نشان می‌دهد: mov w0, #0x0 و ret. برنامه موفقیت را گزارش می‌کند و خارج می‌شود." width="1000" />

<sub>R&R یک برنامهٔ واقعی را برای ایجنت در Hopper باز می‌کند. پاسخ همراه با دستورهایی می‌آید که پشت آن هستند.</sub>

</div>

<div dir="rtl">

## R&R چه می‌کند

قابلیتی در یک برنامه دیده‌اید که می‌خواهید در محصول خودتان داشته باشید؟ از
ایجنت خود بخواهید با R&R آن را بررسی کند. ایجنت می‌تواند برنامه را بدون کد
منبعش بررسی کند، توضیح دهد قابلیت چگونه کار می‌کند، شواهد را نشان دهد و
نسخه‌ای از آن را برای پروژهٔ شما بسازد.

R&R ایجنت شما را به ابزارهایی برای بررسی باینری‌های بومی، برنامه‌های
JavaScript و Electron، اسمبلی‌های .NET، برنامه‌های Android، سفت‌افزار،
وب‌سایت‌ها و فعالیت ضبط‌شدهٔ زمان اجرا و شبکه وصل می‌کند. همین ابزارها را
از ترمینال هم می‌توانید به کار ببرید. تحلیل روی رایانهٔ خودتان اجرا می‌شود و
نتایج، شواهد و محدودیت‌های پشت هر نتیجه‌گیری را در بر دارند.

## نصب

بستهٔ npm با نام `rebuild-rebrand` هنوز منتشر نشده است، بنابراین R&R فعلاً از
کد منبع نصب می‌شود. اگر [Node.js](https://nodejs.org/) و git را نصب دارید، آن
را بسازید و فرمان `rebuild-rebrand` را در `PATH` قرار دهید:

```bash
git clone https://github.com/BusinessBuilders/rebuild-rebrand.git
cd rebuild-rebrand
npm ci --include=dev
npm run build:cached
npm link
```

سپس `rebuild-rebrand setup` را از یک پوشهٔ قابل اعتماد بیرون از پروژه‌ای که
قصد تحلیلش را دارید اجرا کنید. ایجنت خود را انتخاب کنید، برنامهٔ راه‌اندازی را
تأیید کنید و سپس ایجنت را دوباره اجرا کنید. راه‌اندازی پیش از هر کاری از
پیکربندی فعلی شما پشتیبان می‌گیرد. تحلیل بومی می‌تواند از Hopper، Ghidra، IDA
یا Kuna استفاده کند، اگر یکی از آن‌ها را داشته باشید؛ راه‌اندازی می‌تواند پس از
پرسیدن از شما Hopper را نصب کند. سپس سراغ
[اولین بررسی خود](https://businessbuilders.github.io/rebuild-rebrand/first-investigation/) بروید.

[INSTALL.md](../../INSTALL.md) هر گام، ابزارهای اختیاری تحلیل، به‌روزرسانی و
حذف را توضیح می‌دهد. R&R را فقط از همین مخزن دریافت کنید.

تا به حال از ایجنت هوش مصنوعی استفاده نکرده‌اید؟ با
[راهنمای مبتدیان](https://businessbuilders.github.io/rebuild-rebrand/guides/new-to-ai-agents/) شروع کنید.
این اصطلاح برایتان تازه است؟ بخوانید [تحلیل نرم‌افزار چیست](https://businessbuilders.github.io/rebuild-rebrand/guides/what-is-software-analysis/).

راه‌اندازی با [ایجنت‌های پشتیبانی‌شده](../getting-started/installation.md#supported-agents) کار می‌کند؛
ایجنت‌های دیگری که از سرورهای MCP محلی پشتیبانی می‌کنند می‌توانند از
[ثبت دستی](../getting-started/installation.md#mcp-registry) استفاده کنند.
[راهنمای نصب](../getting-started/installation.md) به‌روزرسانی و رفع اشکال را
هم پوشش می‌دهد.

## نمونه‌ها

هر نمونه با یک پرسش از ایجنت شروع می‌شود. مطالعهٔ موردی را بخوانید تا ببینید
R&R چه شواهدی برگرداند و نتیجه چگونه بررسی شد.

### بازی دایناسور: سرعت دویدنش را تغییر دهید

<a href="https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/"><img src="../assets/readme/dino.jpg" alt="بازی دایناسورِ بازسازی‌شده در میانهٔ پرش با یک لغزندهٔ سرعت، کنار پاسخ ایجنت: سرعت از 6 شروع می‌شود و تا وقتی کمتر از 13 است، در هر به‌روزرسانی 0.001 بیشتر می‌شود." width="800" /></a>

قاعده‌ای را که بازی را تندتر می‌کند پیدا کنید، سپس بازی را با یک لغزندهٔ
سرعت بازسازی کنید. [بازی بازسازی‌شده را بازی کنید](https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/)

### Notion: یک کپی را از صفحه تا کلیپ‌بورد دنبال کنید

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/"><img src="../assets/readme/notion.jpg" alt="مسیر عمل کپی در Notion، از صفحه از راه preload و فرایند اصلی تا کلیپ‌بورد Electron، که با کانال notion:clipboard:write به هم وصل شده‌اند." width="800" /></a>

گام‌به‌گام دنبال کنید برنامهٔ دسکتاپ Notion چگونه متن و HTML را کپی می‌کند، همراه
با کد هر گام. [مطالعهٔ موردی را بخوانید](https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/)

### Aegis: کدهای ورود یک برنامهٔ Android را بازسازی کنید

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/"><img src="../assets/readme/aegis.jpg" alt="نمایشی که زمان ساعت را به یک بازهٔ 30 ثانیه‌ای و یک کد شش‌رقمی تبدیل می‌کند، کنار پاسخ ایجنت: برنامه شمارهٔ بازه را با کلید حساب ترکیب می‌کند." width="800" /></a>

پیدا کنید برنامهٔ احراز هویت Aegis کدهای ورود شش‌رقمی خود را چگونه می‌سازد،
سپس محاسبه را با ساعتی که می‌توانید جابه‌جایش کنید بازسازی کنید. [مطالعهٔ موردی را بخوانید](https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/)

### DX-Ball: پخش صدای چپ و راست یک بازی را بازیابی کنید

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/"><img src="../assets/readme/dx-ball.jpg" alt="محاسبهٔ پخش صدای DX-Ball، از تابع در نشانی 0x00406400 تا کد C نگه‌داری‌شده‌ای که با 3,205 حالت اصلی سنجیده شده است." width="800" /></a>

بازیابی کنید که موقعیت یک آجر چگونه تعیین می‌کند صدای برخورد را از کدام سمت
بشنوید، و کد C بازسازی‌شده را در 3,205 حالت با نسخهٔ اصلی بسنجید.
[مطالعهٔ موردی را بخوانید](https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/) ·
[مخزن بازسازی](https://github.com/N0zoM1z0/dx-ball) از N0zoM1z0

### CTF: یک بررسی‌کنندهٔ پرچم را حل کنید

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/"><img src="../assets/readme/ctf.jpg" alt="یکی از ماسک‌های بررسی‌کنندهٔ پرچم که یک موقعیت را انتخاب می‌کند، کنار پاسخ ایجنت: 26 ماسک 26 معادله می‌دهند و حل آن‌ها پرچم را به دست می‌دهد." width="800" /></a>

بررسی‌های چالش masked squares از DownUnderCTF را پیدا کنید، آن‌ها را به
معادله تبدیل کنید و پرچم را با برنامهٔ اصلی تأیید کنید.
[مطالعهٔ موردی را بخوانید](https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/)

### TH04: حلقه‌های گلولهٔ یک بازی DOS را بازیابی کنید

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/"><img src="../assets/readme/th04.jpg" alt="دو حلقهٔ 16 گلوله‌ای، یکی ثابت و دیگری نشانه‌رفته به سوی بازیکن، با فاصلهٔ 16 واحد زاویه میان گلوله‌ها." width="800" /></a>

پیدا کنید بازی PC-98 چگونه گلوله‌های یک حلقه را فاصله‌گذاری می‌کند و حلقه را به
سوی بازیکن نشانه می‌رود. [مطالعهٔ موردی را بخوانید](https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/) ·
[مخزن بازسازی](https://github.com/N0zoM1z0/th04) از N0zoM1z0

[همهٔ مطالعات موردی را ببینید](https://businessbuilders.github.io/rebuild-rebrand/showcase/)

R&R را روی چیز جالبی به کار برده‌اید؟ آن را در یک
[issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues) یا
[pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls) همراه با هدف، پرسش
خود و آنچه یافتید به اشتراک بگذارید.

## R&R چگونه کار می‌کند

1. **شما می‌پرسید**: از ایجنت خود دربارهٔ برنامه، بازی یا وب‌سایتی روی رایانه‌تان.
2. **R&R درون آن را می‌بیند**: برای ایجنت شما، با ابزارهایی مانند Hopper،
   Ghidra یا IDA، و کد پشت قابلیت را پیدا می‌کند.
3. **ایجنت شما شواهد را می‌خواند**: کد، جاهایی که به کار رفته و آنچه هنوز
   ناشناخته است. می‌تواند از R&R پرسش‌های تکمیلی بپرسد.
4. **ایجنت شما از آموخته‌هایش استفاده می‌کند**: تا قابلیت را توضیح دهد، یا
   نسخه‌ای از آن را برای پروژهٔ شما بسازد و آزمایش کند.

ایجنت‌ها از راه MCP به R&R وصل می‌شوند و ابزار خط فرمان همان گام‌ها را اجرا
می‌کند.

<a id="current-status"></a>

## چه چیزهایی را می‌توانید تحلیل کنید

R&R باینری‌های بومی، برنامه‌های JavaScript و Electron، وب‌سایت‌ها، اسمبلی‌های
.NET، برنامه‌های Android، سفت‌افزار و فعالیت ضبط‌شدهٔ زمان اجرا و شبکه را
پوشش می‌دهد. [هدف‌های پشتیبانی‌شده و پیش‌نیازها](../reference/supported-targets.md)
و [راهنماها](https://businessbuilders.github.io/rebuild-rebrand/guides/) را ببینید.

<a id="choosing-a-deep-analysis-provider"></a>

برای دیکامپایل بومی، ارائه‌دهنده‌ای را انتخاب کنید که از قالب هدف شما و سیستم
عامل رایانه‌تان پشتیبانی کند. [انتخاب ارائه‌دهندهٔ تحلیل عمیق](../reference/supported-targets.md#choosing-a-deep-analysis-provider) را ببینید.
از قبل از Ghidra یا IDA استفاده می‌کنید؟ [استفاده از Ghidra یا IDA با ایجنت هوش مصنوعی](https://businessbuilders.github.io/rebuild-rebrand/guides/ghidra-ida-ai-agent/) را ببینید.

## آنچه همراهش می‌آید

- **یک ابزار خط فرمان.** همان تحلیل را از ترمینال اجرا کنید، برای نمونه
  `rebuild-rebrand analyze-javascript-application /path/to/app --json`.
  [راهنمای CLI و Evidence](../getting-started/cli.md) را ببینید.
- **محیط‌های تمرینی برای ایجنت‌ها.** یک نسخهٔ محلی از یک نشست وب ضبط‌شده یا یک
  برنامهٔ دسکتاپ Linux بسازید تا ایجنت بتواند روی یک کار تمرین کند و نتیجه‌اش
  را بسنجد. [ساخت محیط‌های RL با R&R](../agent-environments-quickstart.md) را ببینید.

## پرسش‌ها

می‌خواهید بدانید به Hopper نیاز دارید یا نه، آیا برنامهٔ شما جایی بارگذاری
می‌شود، یا وقتی چیزی خراب شد چه کنید؟ پاسخ‌ها در [پرسش‌های متداول](https://businessbuilders.github.io/rebuild-rebrand/faq/)
آمده است. برای هر چیز دیگری یک
[issue در GitHub](https://github.com/BusinessBuilders/rebuild-rebrand/issues) باز کنید.

## مستندات

با [راهنماهای گام‌به‌گام](https://businessbuilders.github.io/rebuild-rebrand/guides/) وب‌سایت شروع کنید.
برای گزینه‌های دقیق، پیش‌نیازها و قراردادهای نتیجه:

- [نصب و راه‌اندازی](../getting-started/installation.md): ثبت ایجنت، پیکربندی ارائه‌دهنده، به‌روزرسانی و حذف.
- [آمادگی و رفع اشکال](../getting-started/installation.md#check-readiness-for-your-task): عیب‌یابی یک ایجنت یا یک موتور تحلیل.
- [CLI و Evidence](../getting-started/cli.md): فرمان‌ها، انتخاب ارائه‌دهنده، اسنپ‌شات‌ها، ورود و خروج داده و وضعیت‌های خروج.
- [قراردادهای MCP](../reference/mcp-contracts.md) و [پرامپت‌های ایجنت](../getting-started/mcp-prompts.md): نتایج ابزار، نشست‌ها و بررسی‌های راهنمایی‌شده.
- [کاتالوگ ابزارها](../reference/mcp-contracts.md#generated-catalog): فهرست خودکار ابزارها، ارائه‌دهنده‌ها و فرمان‌های CLI.

آسیب‌پذیری‌ها را از راه [SECURITY.md](../../SECURITY.md) گزارش کنید.

## بر پایهٔ REA

Rebuild & Rebrand توزیعی مستقل است که از [REA](https://github.com/morluto/rea)
ساخته شده؛ ابزار متن‌باز تحلیل نرم‌افزار ساختهٔ [morluto](https://github.com/morluto)
که با مجوز MIT منتشر شده است. این توزیع از کامیت
`a8cfec48ca3761c1a8f73f336d2f784d07032c6e` در REA (نسخهٔ 7.1.0) ساخته شده است.

نگه‌داری Rebuild & Rebrand با
[Business Builders](https://github.com/BusinessBuilders) است. این پروژه با
پروژهٔ REA وابستگی ندارد و مورد تأیید آن نیست.

- [UPSTREAM.md](../../UPSTREAM.md): پروژهٔ اصلی، کامیت پایهٔ دقیق و روش ادغام تغییرات بعدی REA.
- [REBRANDING.md](../../REBRANDING.md): چه چیزهایی نسبت به REA تغییر کرد، چه چیزهایی برای سازگاری ثابت ماند و چگونه نام محصول را دوباره تغییر دهید.

## مشارکت

از کمک شما به R&R خوشحال می‌شویم! برای گزارش باگ یا پیشنهاد قابلیت
[یک issue باز کنید](https://github.com/BusinessBuilders/rebuild-rebrand/issues)، یا برای بهبود کد یا
مستندات [یک pull request بفرستید](https://github.com/BusinessBuilders/rebuild-rebrand/pulls).
برای راه‌اندازی محیط توسعه و بررسی‌ها [CONTRIBUTING.md](../../CONTRIBUTING.md)
و برای مسیرهای راستی‌آزمایی [راهنمای آزمون](../development/testing.md) را
ببینید.

R&R به لطف همهٔ کسانی وجود دارد که REA را ساختند، آزمودند و بهتر کردند.

<a href="https://businessbuilders.github.io/rebuild-rebrand/contributors/">
  <img src="../../website/public/contributors/avatars.png" alt="مشارکت‌کنندگان REA" />
</a>

## سلب مسئولیت

برای راهنمای استفادهٔ مسئولانه، [DISCLAIMER.md](../../DISCLAIMER.md) را ببینید.

موضع پروژه دربارهٔ استفادهٔ غیرقانونی یا غیرمجاز همهٔ نسخه‌های R&R، کانال‌های
توزیع و سکوها را در بر می‌گیرد؛ هر نسخه مجوزهای مربوط به خود را حفظ می‌کند.

R&R برای پژوهش قانونی، آموزش، سازگاری میان برنامه‌ها، نگه‌داری نرم‌افزار و
تحلیل نرم‌افزاری است که مالک آن هستید یا مجاز به بررسی‌اش هستید.

## مجوز

[MIT](../../LICENSE)

کدی که برای R&R نوشته شده تحت مجوز MIT است. مواد شخص ثالث مجوزها و
اعلان‌های حق نشر خود را حفظ می‌کنند؛ برای فهرست وابستگی‌ها، متن مجوزهای
حفظ‌شده و شرایط ابزارهای خارجی، [اعلان‌های شخص ثالث](../../THIRD_PARTY_NOTICES.md)
را ببینید.

**شما باید ابزارهای تجاری را به‌طور قانونی تهیه کرده باشید و مجاز به استفاده از
آن‌ها باشید**، از جمله دیکامپایلرهای IDA Pro / Hex-Rays، Hopper و JEB، مطابق
مجوزهای مربوط به آن‌ها. R&R هیچ مجوز ابزار، کلید یا حق فعال‌سازی‌ای نمی‌دهد.
نسخه‌های آزمایشی و نمایشی همچنان تابع شرایط فروشنده هستند، از جمله محدودیت‌های
مربوط به کاربر، قابلیت‌ها، خودکارسازی و اشتراک‌گذاری خروجی. استفاده از نسخه‌های
کرک‌شده، کلیدهای سرقتی، اشتراک‌گذاری غیرمجاز کلید و دور زدن محدودیت‌های مجوز
مجاز نیست. این راهنما مجوز MIT یا مجوزهای شخص ثالث را تغییر نمی‌دهد.

</div>
