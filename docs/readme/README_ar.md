<div align="center">

<img src="../assets/rebuild-rebrand-logo.png" alt="شعار Rebuild & Rebrand: الحرفان R&R فوق الاسم" width="200">

# Rebuild & Rebrand

**Understand. Reimagine. Rebuild.**

رأيت ميزة تعجبك؟ افهم طريقة عملها حتى مستوى الشيفرة الثنائية.<br />
اسأل وكيل البرمجة الخاص بك عن تطبيق أو لعبة أو موقع ويب. يتيح له R&R أن ينظر إلى الداخل،<br />
ويشرح طريقة عمل الميزة، ويعرض الأدلة، ويبني نسخة منها لمشروعك.

[![ترخيص MIT](https://img.shields.io/badge/license-MIT-4F8CFF?style=flat-square)](../../LICENSE)

<sub>[English](../../README.md) · [简体中文](README_zh.md) · [繁體中文](README_zh-TW.md) · [日本語](README_ja.md) · [한국어](README_ko.md) · [Türkçe](README_tr.md) · [Русский](README_ru.md) · [Tiếng Việt](README_vi.md) · [ไทย](README_th.md) · [Deutsch](README_de.md) · [Español](README_es.md) · [Français](README_fr.md) · [Українська](README_uk.md) · [Polski](README_pl.md) · [Português (Brasil)](README_pt-BR.md) · **العربية** · [فارسی](README_fa.md) · [Bahasa Indonesia](README_id.md) · [Italiano](README_it.md) · [Ελληνικά](README_el.md) · [മലയാളം](README_ml.md) · [Roman Urdu](README_ur-Latn.md) · [Română](README_ro.md) · [Български](README_bg.md) · [हिन्दी](README_hi.md) · [Nederlands](README_nl.md) · [বাংলা](README_bn.md)</sub>

<a href="../../INSTALL.md"><img alt="ابدأ الآن" src="https://img.shields.io/badge/Get%20started-4F8CFF?style=for-the-badge" height="40"></a> <a href="https://github.com/BusinessBuilders/rebuild-rebrand"><img alt="اعرض المشروع على GitHub" src="https://img.shields.io/badge/View%20on%20GitHub-23262D?style=for-the-badge&logo=github&logoColor=white" height="40"></a>

<br />

<img src="../assets/readme/hero.jpg" alt="يسأل وكيل البرمجة R&R عمّا يفعله /usr/bin/true. يفتح R&R البرنامج في Hopper، ويجد نقطة الدخول عند العنوان 0x100000368، ويعرض التعليمتين: mov w0, #0x0 وret. يُبلغ البرنامج بالنجاح ثم ينتهي." width="1000" />

<sub>يفتح R&R برنامجًا حقيقيًا في Hopper لصالح وكيل. وتأتي الإجابة مع التعليمات التي تستند إليها.</sub>

</div>

## ماذا يفعل R&R

رأيت ميزة في تطبيق وتريدها في منتجك؟ اطلب من وكيلك أن يحلّلها باستخدام R&R.
يستطيع الوكيل فحص التطبيق دون شيفرته المصدرية، وشرح طريقة عمل الميزة، وعرض
الأدلة، وبناء نسخة منها لمشروعك.

يربط R&R وكيلك بأدوات لفحص الملفات الثنائية الأصلية، وتطبيقات JavaScript
وElectron، وتجميعات .NET، وتطبيقات Android، والبرامج الثابتة، ومواقع الويب،
ونشاط وقت التشغيل والشبكة المسجّل. ويمكنك أيضًا استخدام الأدوات نفسها من
الطرفية. يجري التحليل على حاسوبك، وتتضمن النتائج الأدلة والحدود التي يقوم
عليها كل استنتاج.

## التثبيت

لم تُنشر حزمة npm المسماة `rebuild-rebrand` بعد، لذلك يُثبَّت R&R اليوم من
المصدر. إذا كان لديك [Node.js](https://nodejs.org/) وgit، فابنِه وضع الأمر
`rebuild-rebrand` في `PATH`:

```bash
git clone https://github.com/BusinessBuilders/rebuild-rebrand.git
cd rebuild-rebrand
npm ci --include=dev
npm run build:cached
npm link
```

ثم شغّل `rebuild-rebrand setup` من مجلد موثوق خارج المشروع الذي تنوي تحليله.
اختر وكيلك، ووافق على خطة الإعداد، ثم أعد تشغيل الوكيل. يحفظ الإعداد نسخة
احتياطية من إعداداتك الحالية أولًا. يمكن للتحليل الأصلي استخدام Hopper أو
Ghidra أو IDA أو Kuna إن كان أحدها لديك؛ ويمكن للإعداد تثبيت Hopper لك بعد
أن يسألك. ثم تابع إلى
[تحليلك الأول](https://businessbuilders.github.io/rebuild-rebrand/first-investigation/).

يشرح [INSTALL.md](../../INSTALL.md) كل خطوة، وأدوات التحليل الاختيارية،
والتحديث والإزالة. احصل على R&R من هذا المستودع فقط.

لم تستخدم وكيل ذكاء اصطناعي من قبل؟ ابدأ
[بدليل المبتدئين](https://businessbuilders.github.io/rebuild-rebrand/guides/new-to-ai-agents/).
المصطلح جديد عليك؟ اقرأ [ما تحليل البرمجيات](https://businessbuilders.github.io/rebuild-rebrand/guides/what-is-software-analysis/).

يعمل الإعداد مع [الوكلاء المدعومين](../getting-started/installation.md#supported-agents)؛
ويمكن للوكلاء الآخرين الذين يدعمون خوادم MCP المحلية استخدام
[التسجيل اليدوي](../getting-started/installation.md#mcp-registry). ويغطي
[دليل التثبيت](../getting-started/installation.md) أيضًا التحديثات وحل
المشكلات.

## أمثلة

يبدأ كل مثال بسؤال واحد للوكيل. اقرأ دراسة الحالة لترى الأدلة التي أعادها
R&R وكيف جرى التحقق من النتيجة.

### لعبة الديناصور: غيّر سرعة الجري

<a href="https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/"><img src="../assets/readme/dino.jpg" alt="لعبة الديناصور المعاد بناؤها في منتصف قفزة مع شريط للسرعة، وبجانبها إجابة الوكيل: تبدأ السرعة من 6 وتزيد بمقدار 0.001 في كل تحديث ما دامت أقل من 13." width="800" /></a>

اعثر على القاعدة التي تزيد سرعة اللعبة، ثم أعد بناءها مع شريط للسرعة.
[العب اللعبة المعاد بناؤها](https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/)

### Notion: تتبّع عملية نسخ من الصفحة إلى الحافظة

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/"><img src="../assets/readme/notion.jpg" alt="مسار عملية النسخ في Notion: من الصفحة عبر سكربت preload والعملية الرئيسية إلى حافظة Electron، مرتبطة بقناة notion:clipboard:write." width="800" /></a>

تتبّع خطوة بخطوة كيف ينسخ تطبيق Notion لسطح المكتب النص وHTML، مع الكود في كل
خطوة. [اقرأ دراسة الحالة](https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/)

### Aegis: أعِد بناء رموز الدخول في تطبيق Android

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/"><img src="../assets/readme/aegis.jpg" alt="عرض توضيحي يحوّل وقت الساعة إلى فترة مدتها 30 ثانية ورمز من ستة أرقام، وبجانبه إجابة الوكيل: يمزج التطبيق رقم الفترة مع مفتاح الحساب." width="800" /></a>

اعثر على الطريقة التي يولّد بها تطبيق المصادقة Aegis رموز الدخول المكوّنة من
ستة أرقام، ثم أعد بناء الحساب مع ساعة يمكنك تحريكها. [اقرأ دراسة الحالة](https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/)

### DX-Ball: استخلص توزيع الصوت في لعبة

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/"><img src="../assets/readme/dx-ball.jpg" alt="حساب توزيع الصوت في DX-Ball: من الدالة عند العنوان 0x00406400 إلى كود C مُصان تحقّقنا منه مقابل 3,205 حالة أصلية." width="800" /></a>

استخلص كيف يحدد موضع الطوبة الجهة التي تسمع منها صوت الضربة، وتحقّق من كود C
المعاد بناؤه مقابل الأصل في 3,205 حالة.
[اقرأ دراسة الحالة](https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/) ·
[مستودع إعادة البناء](https://github.com/N0zoM1z0/dx-ball) من N0zoM1z0

### CTF: حُلّ مدقّق علم

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/"><img src="../assets/readme/ctf.jpg" alt="أحد أقنعة مدقّق العلم يختار موضعًا واحدًا، وبجانبه إجابة الوكيل: 26 قناعًا تعطي 26 معادلة، وحلّها يعطي العلم." width="800" /></a>

اعثر على الفحوص في تحدي masked squares من DownUnderCTF، وحوّلها إلى معادلات،
وأكّد العلم باستخدام البرنامج الأصلي.
[اقرأ دراسة الحالة](https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/)

### TH04: استخلص حلقات الرصاص في لعبة DOS

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/"><img src="../assets/readme/th04.jpg" alt="حلقتان من 16 رصاصة، إحداهما ثابتة والأخرى موجّهة نحو اللاعب، تفصل بين رصاصاتها 16 وحدة زاوية." width="800" /></a>

اعثر على الطريقة التي توزّع بها لعبة PC-98 حلقة من الرصاص وتوجّهها نحو
اللاعب. [اقرأ دراسة الحالة](https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/) ·
[مستودع إعادة البناء](https://github.com/N0zoM1z0/th04) من N0zoM1z0

[شاهد كل دراسات الحالة](https://businessbuilders.github.io/rebuild-rebrand/showcase/)

استخدمت R&R على شيء مثير للاهتمام؟ شاركه في
[issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues) أو
[pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls) مع الهدف وسؤالك
وما وجدته.

## كيف يعمل R&R

1. **تسأل** وكيلك عن تطبيق أو لعبة أو موقع ويب على حاسوبك.
2. **ينظر R&R إلى الداخل** لصالح وكيلك، مستخدمًا أدوات مثل Hopper أو Ghidra
   أو IDA، ويجد الكود الذي يقف وراء الميزة.
3. **يقرأ وكيلك الأدلة**: الكود، وأين يُستخدم، وما لا يزال مجهولًا. ويمكنه
   أن يطرح على R&R أسئلة متابعة.
4. **يستخدم وكيلك ما تعلّمه** ليشرح الميزة، أو ليبني نسخة منها لمشروعك
   ويختبرها.

تتصل الوكلاء بـ R&R عبر MCP، وتنفّذ أداة سطر الأوامر الخطوات نفسها.

<a id="current-status"></a>

## ما الذي يمكنك تحليله

يغطي R&R الملفات الثنائية الأصلية، وتطبيقات JavaScript وElectron، ومواقع
الويب، وتجميعات .NET، وتطبيقات Android، والبرامج الثابتة، ونشاط وقت التشغيل
والشبكة المسجّل. راجع
[الأهداف المدعومة والمتطلبات](../reference/supported-targets.md)
و[الأدلة](https://businessbuilders.github.io/rebuild-rebrand/guides/).

<a id="choosing-a-deep-analysis-provider"></a>

لفك التجميع الأصلي، اختر مزوّدًا يدعم صيغة هدفك ونظام تشغيل حاسوبك. راجع
[اختيار مزوّد للتحليل العميق](../reference/supported-targets.md#choosing-a-deep-analysis-provider).
تستخدم Ghidra أو IDA بالفعل؟ راجع [استخدام Ghidra أو IDA مع وكيل ذكاء اصطناعي](https://businessbuilders.github.io/rebuild-rebrand/guides/ghidra-ida-ai-agent/).

## ما يتضمنه أيضًا

- **أداة لسطر الأوامر.** شغّل التحليل نفسه من الطرفية، مثلًا
  `rebuild-rebrand analyze-javascript-application /path/to/app --json`.
  راجع [دليل CLI وEvidence](../getting-started/cli.md).
- **بيئات تدريب للوكلاء.** ابنِ نسخة محلية من جلسة ويب مسجّلة أو من تطبيق
  سطح مكتب على Linux كي يتدرّب الوكيل على مهمة ويتحقق من نتيجته. راجع
  [بناء بيئات RL باستخدام R&R](../agent-environments-quickstart.md).

## أسئلة

هل تتساءل هل تحتاج إلى Hopper، أو هل يُرفع تطبيقك إلى أي مكان، أو ماذا تفعل
عندما يتعطل شيء؟ تجد الإجابات في [الأسئلة الشائعة](https://businessbuilders.github.io/rebuild-rebrand/faq/).
ولأي شيء آخر، افتح
[issue على GitHub](https://github.com/BusinessBuilders/rebuild-rebrand/issues).

## التوثيق

ابدأ [بالأدلة العملية](https://businessbuilders.github.io/rebuild-rebrand/guides/) على الموقع.
للخيارات الدقيقة والمتطلبات المسبقة وعقود النتائج:

- [التثبيت والإعداد](../getting-started/installation.md): تسجيل الوكلاء، وإعداد المزوّدين، والتحديث والإزالة.
- [الجاهزية وحل المشكلات](../getting-started/installation.md#check-readiness-for-your-task): شخّص وكيلًا واحدًا أو محرّك تحليل واحدًا.
- [CLI وEvidence](../getting-started/cli.md): الأوامر، واختيار المزوّد، واللقطات، والاستيراد والتصدير، وحالات الخروج.
- [عقود MCP](../reference/mcp-contracts.md) و[موجّهات الوكلاء](../getting-started/mcp-prompts.md): نتائج الأدوات، والجلسات، والتحليلات الموجّهة.
- [فهرس الأدوات](../reference/mcp-contracts.md#generated-catalog): قائمة مولّدة تلقائيًا بالأدوات والمزوّدين وأوامر CLI.

أبلغ عن الثغرات الأمنية عبر [SECURITY.md](../../SECURITY.md).

## مبني على REA

Rebuild & Rebrand توزيعة مستقلة مبنية على [REA](https://github.com/morluto/rea)،
أداة تحليل البرمجيات مفتوحة المصدر من تطوير [morluto](https://github.com/morluto)،
والصادرة بترخيص MIT. وهي مبنية من الإيداع
`a8cfec48ca3761c1a8f73f336d2f784d07032c6e` في REA (الإصدار 7.1.0).

تتولى [Business Builders](https://github.com/BusinessBuilders) صيانة
Rebuild & Rebrand. وهي غير تابعة لمشروع REA ولا يصادق عليها.

- [UPSTREAM.md](../../UPSTREAM.md): المشروع الأصلي، والإيداع الأساسي بالضبط، وكيفية دمج تغييرات REA اللاحقة.
- [REBRANDING.md](../../REBRANDING.md): ما الذي تغيّر عن REA، وما الذي بقي كما هو للحفاظ على التوافق، وكيفية إعادة تسمية المنتج مرة أخرى.

## المساهمة

يسعدنا أن تساعدنا في R&R! [افتح issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues)
للإبلاغ عن خطأ أو اقتراح ميزة، أو [أرسل pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls)
لتحسين الكود أو الوثائق. راجع [CONTRIBUTING.md](../../CONTRIBUTING.md) لإعداد
بيئة التطوير والفحوص، و[دليل الاختبار](../development/testing.md) لمسارات
التحقق.

يوجد R&R بفضل كل من بنى REA واختبره وحسّنه.

<a href="https://businessbuilders.github.io/rebuild-rebrand/contributors/">
  <img src="../../website/public/contributors/avatars.png" alt="المساهمون في REA" />
</a>

## إخلاء المسؤولية

راجع [DISCLAIMER.md](../../DISCLAIMER.md) للحصول على إرشادات الاستخدام المسؤول.

يشمل موقف المشروع من الاستخدام غير القانوني أو غير المصرّح به جميع إصدارات R&R
وقنوات توزيعه ومنصاته؛ وتحتفظ كل نسخة بالتراخيص المنطبقة عليها.

R&R مخصص للبحث والتعليم والتشغيل البيني وحفظ البرمجيات بشكل قانوني، ولتحليل
البرمجيات التي تملكها أو لديك تفويض لفحصها.

## الترخيص

[MIT](../../LICENSE)

الشيفرة المكتوبة لـ R&R مرخّصة بموجب MIT. تحتفظ مواد الأطراف الثالثة
بتراخيصها وإشعارات حقوق النشر الخاصة بها؛ راجع
[إشعارات الأطراف الثالثة](../../THIRD_PARTY_NOTICES.md) للاطلاع على قائمة
التبعيات ونصوص التراخيص المحفوظة وشروط الأدوات الخارجية.

**يجب أن تحصل على الأدوات التجارية بطريقة قانونية وأن تكون مخوّلًا باستخدامها**،
بما في ذلك أدوات فك التجميع IDA Pro / Hex-Rays وHopper وJEB، وفق تراخيصها
المنطبقة. لا يمنح R&R أي ترخيص أو مفتاح أو حق تفعيل لأي أداة. تظل النسخ
التجريبية ونسخ العرض خاضعة لشروط المورّدين، بما في ذلك القيود المتعلقة
بالمستخدمين والميزات والأتمتة ومشاركة المخرجات. النسخ المكسورة الحماية،
والمفاتيح المسروقة، ومشاركة المفاتيح دون تصريح، والتحايل على قيود الترخيص كلها
غير مصرّح بها. لا تعدّل هذه الإرشادات ترخيص MIT أو تراخيص الأطراف الثالثة.
