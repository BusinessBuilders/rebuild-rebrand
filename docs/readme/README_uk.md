<div align="center">

<img src="../assets/rebuild-rebrand-logo.png" alt="Логотип Rebuild & Rebrand: монограма R&R над назвою" width="200">

# Rebuild & Rebrand

**Understand. Reimagine. Rebuild.**

Побачили функцію, яка вам подобається? Зрозумійте, як вона працює, аж до двійкового коду.<br />
Запитайте свого агента для програмування про застосунок, гру чи сайт. R&R дає йому змогу зазирнути всередину,<br />
пояснити, як працює функція, показати докази й створити її версію для вашого проєкту.

[![Ліцензія MIT](https://img.shields.io/badge/license-MIT-4F8CFF?style=flat-square)](../../LICENSE)

<sub>[English](../../README.md) · [简体中文](README_zh.md) · [繁體中文](README_zh-TW.md) · [日本語](README_ja.md) · [한국어](README_ko.md) · [Türkçe](README_tr.md) · [Русский](README_ru.md) · [Tiếng Việt](README_vi.md) · [ไทย](README_th.md) · [Deutsch](README_de.md) · [Español](README_es.md) · [Français](README_fr.md) · **Українська** · [Polski](README_pl.md) · [Português (Brasil)](README_pt-BR.md) · [العربية](README_ar.md) · [فارسی](README_fa.md) · [Bahasa Indonesia](README_id.md) · [Italiano](README_it.md) · [Ελληνικά](README_el.md) · [മലയാളം](README_ml.md) · [Roman Urdu](README_ur-Latn.md) · [Română](README_ro.md) · [Български](README_bg.md) · [हिन्दी](README_hi.md) · [Nederlands](README_nl.md) · [বাংলা](README_bn.md)</sub>

<a href="../../INSTALL.md"><img alt="Почати" src="https://img.shields.io/badge/Get%20started-4F8CFF?style=for-the-badge" height="40"></a> <a href="https://github.com/BusinessBuilders/rebuild-rebrand"><img alt="Відкрити на GitHub" src="https://img.shields.io/badge/View%20on%20GitHub-23262D?style=for-the-badge&logo=github&logoColor=white" height="40"></a>

<br />

<img src="../assets/readme/hero.jpg" alt="Агент для програмування запитує R&R, що робить /usr/bin/true. R&R відкриває програму в Hopper, знаходить точку входу за адресою 0x100000368 і показує дві інструкції: mov w0, #0x0 та ret. Програма повідомляє про успіх і завершується." width="1000" />

<sub>R&R відкриває справжню програму в Hopper для агента. Відповідь надходить разом з інструкціями, на яких вона ґрунтується.</sub>

</div>

## Що робить R&R

Побачили в застосунку функцію, яку хочете мати у своєму продукті? Попросіть
агента дослідити її за допомогою R&R. Він може вивчити застосунок без
вихідного коду, пояснити, як працює функція, показати докази й створити її
версію для вашого проєкту.

R&R підключає вашого агента до інструментів для вивчення нативних бінарних
файлів, застосунків JavaScript і Electron, збірок .NET, Android-застосунків,
прошивок, сайтів, а також записаної активності під час виконання та в мережі.
Ті самі інструменти можна використовувати й з термінала. Аналіз виконується на
вашому комп’ютері, а результати показують докази й обмеження, на яких
ґрунтується кожен висновок.

## Встановлення

Пакет npm `rebuild-rebrand` ще не опубліковано, тому зараз R&R встановлюється з
вихідного коду. Якщо у вас встановлено [Node.js](https://nodejs.org/) і git,
зберіть його та додайте команду `rebuild-rebrand` у `PATH`:

```bash
git clone https://github.com/BusinessBuilders/rebuild-rebrand.git
cd rebuild-rebrand
npm ci --include=dev
npm run build:cached
npm link
```

Потім виконайте `rebuild-rebrand setup` у надійній папці поза проєктом, який
збираєтеся аналізувати. Виберіть агента, схваліть план налаштування й
перезапустіть агента. Перед змінами налаштування створює резервну копію
поточної конфігурації. Для нативного аналізу підійде Hopper, Ghidra, IDA або
Kuna, якщо один із них у вас уже є; після вашої згоди налаштування може саме
встановити Hopper. Далі переходьте до
[свого першого дослідження](https://businessbuilders.github.io/rebuild-rebrand/first-investigation/).

[INSTALL.md](../../INSTALL.md) описує кожен крок, додаткові інструменти
аналізу, оновлення й видалення. Завантажуйте R&R лише з цього репозиторію.

Ніколи не користувалися ШІ-агентом? Почніть із
[посібника для початківців](https://businessbuilders.github.io/rebuild-rebrand/guides/new-to-ai-agents/).
Уперше чуєте цей термін? Прочитайте, [що таке аналіз програм](https://businessbuilders.github.io/rebuild-rebrand/guides/what-is-software-analysis/).

Налаштування працює з [підтримуваними агентами](../getting-started/installation.md#supported-agents);
інші агенти, що підтримують локальні MCP-сервери, можуть використати
[ручну реєстрацію](../getting-started/installation.md#mcp-registry).
[Посібник зі встановлення](../getting-started/installation.md) також
розповідає про оновлення й усунення неполадок.

## Приклади

Кожен приклад починається з одного запитання до агента. Прочитайте розбір, щоб
побачити, які докази повернув R&R і як перевіряли результат.

### Гра з динозавриком: змінюємо швидкість бігу

<a href="https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/"><img src="../assets/readme/dino.jpg" alt="Відтворена гра з динозавриком у стрибку та з повзунком швидкості, поруч відповідь агента: швидкість починається з 6 і зростає на 0,001 з кожним оновленням, поки вона нижча за 13." width="800" /></a>

Знайдіть правило, за яким гра прискорюється, а потім відтворіть її з повзунком
швидкості. [Зіграти у відтворену гру](https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/)

### Notion: стежимо за копіюванням від сторінки до буфера обміну

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/"><img src="../assets/readme/notion.jpg" alt="Шлях дії копіювання в Notion: від сторінки через preload і головний процес до буфера обміну Electron, поєднаний каналом notion:clipboard:write." width="800" /></a>

Крок за кроком простежте, як настільний застосунок Notion копіює текст і HTML,
з кодом на кожному кроці. [Читати розбір](https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/)

### Aegis: відтворюємо коди входу Android-застосунку

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/"><img src="../assets/readme/aegis.jpg" alt="Демо, яке перетворює час на годиннику на 30-секундний інтервал і шестизначний код, поруч відповідь агента: застосунок поєднує номер інтервалу з ключем облікового запису." width="800" /></a>

З’ясуйте, як автентифікатор Aegis створює шестизначні коди входу, а потім
відтворіть цей розрахунок із годинником, який можна переводити. [Читати розбір](https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/)

### DX-Ball: відновлюємо панорамування звуку в грі

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/"><img src="../assets/readme/dx-ball.jpg" alt="Розрахунок панорамування звуку в DX-Ball: від функції за адресою 0x00406400 до підтримуваного коду на C, перевіреного на 3205 початкових випадках." width="800" /></a>

Відновіть, як положення цеглини визначає, з якого боку чути удар, і порівняйте
відтворений код на C з оригіналом у 3205 випадках.
[Читати розбір](https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/) ·
[Репозиторій реконструкції](https://github.com/N0zoM1z0/dx-ball) від N0zoM1z0

### CTF: розв’язуємо перевірку прапора

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/"><img src="../assets/readme/ctf.jpg" alt="Одна з масок перевірки прапора вибирає одну позицію, поруч відповідь агента: 26 масок дають 26 рівнянь, а їхній розв’язок дає прапор." width="800" /></a>

Знайдіть перевірки в завданні masked squares з DownUnderCTF, перетворіть їх на
рівняння й підтвердьте прапор за допомогою початкової програми.
[Читати розбір](https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/)

### TH04: відновлюємо кільця куль у DOS-грі

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/"><img src="../assets/readme/th04.jpg" alt="Два кільця по 16 куль: одне нерухоме, друге націлене на гравця; між кулями 16 одиниць кута." width="800" /></a>

З’ясуйте, як гра для PC-98 розставляє кулі по кільцю й націлює його на гравця.
[Читати розбір](https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/) ·
[Репозиторій реконструкції](https://github.com/N0zoM1z0/th04) від N0zoM1z0

[Усі приклади](https://businessbuilders.github.io/rebuild-rebrand/showcase/)

Дослідили за допомогою R&R щось цікаве? Розкажіть про це в
[issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues) або
[pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls): вкажіть ціль, своє
запитання й те, що ви знайшли.

## Як працює R&R

1. **Ви запитуєте** агента про застосунок, гру чи сайт на вашому комп’ютері.
2. **R&R зазирає всередину** для вашого агента за допомогою таких інструментів,
   як Hopper, Ghidra чи IDA, і знаходить код, що стоїть за функцією.
3. **Агент читає докази**: код, місця, де він використовується, і те, що поки
   невідомо. Він може поставити R&R уточнювальні запитання.
4. **Агент використовує здобуті знання**, щоб пояснити функцію або зібрати й
   перевірити її версію для вашого проєкту.

Агенти підключаються до R&R через MCP, а інструмент командного рядка виконує ті
самі кроки.

<a id="current-status"></a>

## Що можна аналізувати

R&R працює з нативними бінарними файлами, застосунками JavaScript і Electron,
сайтами, збірками .NET, Android-застосунками, прошивками, а також із записаною
активністю під час виконання та в мережі. Див.
[підтримувані цілі та вимоги](../reference/supported-targets.md)
і [посібники](https://businessbuilders.github.io/rebuild-rebrand/guides/).

<a id="choosing-a-deep-analysis-provider"></a>

Для нативної декомпіляції виберіть провайдера, який підтримує формат вашої цілі
та ОС комп’ютера. Див. [вибір провайдера глибокого аналізу](../reference/supported-targets.md#choosing-a-deep-analysis-provider).
Уже користуєтеся Ghidra чи IDA? Див. [Ghidra або IDA разом з ШІ-агентом](https://businessbuilders.github.io/rebuild-rebrand/guides/ghidra-ida-ai-agent/).

## Що ще входить до комплекту

- **Інструмент командного рядка.** Той самий аналіз можна запустити з
  термінала, наприклад `rebuild-rebrand analyze-javascript-application /path/to/app --json`.
  Див. [посібник з CLI та Evidence](../getting-started/cli.md).
- **Навчальні середовища для агентів.** Зберіть локальну копію записаного
  вебсеансу або настільного застосунку для Linux, щоб агент міг потренуватися на
  завданні й перевірити результат. Див.
  [Створення середовищ RL з R&R](../agent-environments-quickstart.md).

## Запитання

Чи потрібен вам Hopper, чи завантажується кудись ваш застосунок, що робити,
коли щось зламалося? Відповіді є в [FAQ](https://businessbuilders.github.io/rebuild-rebrand/faq/).
З будь-яких інших питань створіть
[issue на GitHub](https://github.com/BusinessBuilders/rebuild-rebrand/issues).

## Документація

Почніть із [покрокових посібників](https://businessbuilders.github.io/rebuild-rebrand/guides/) на сайті.
Точні параметри, попередні вимоги й контракти результатів:

- [Встановлення та налаштування](../getting-started/installation.md): реєстрація агентів, налаштування провайдерів, оновлення й видалення.
- [Готовність та усунення неполадок](../getting-started/installation.md#check-readiness-for-your-task): діагностика одного агента або рушія аналізу.
- [CLI та Evidence](../getting-started/cli.md): команди, вибір провайдера, знімки, імпорт і експорт, коди завершення.
- [Контракти MCP](../reference/mcp-contracts.md) і [запити для агентів](../getting-started/mcp-prompts.md): результати інструментів, сеанси й покрокові дослідження.
- [Каталог інструментів](../reference/mcp-contracts.md#generated-catalog): автоматично створений перелік інструментів, провайдерів і команд CLI.

Про вразливості повідомляйте так, як описано в [SECURITY.md](../../SECURITY.md).

## Засновано на REA

Rebuild & Rebrand — незалежний дистрибутив, створений на основі
[REA](https://github.com/morluto/rea), інструмента для аналізу програм із
відкритим кодом від [morluto](https://github.com/morluto), випущеного під
ліцензією MIT. Його зібрано з коміту REA
`a8cfec48ca3761c1a8f73f336d2f784d07032c6e` (версія 7.1.0).

Rebuild & Rebrand підтримує
[Business Builders](https://github.com/BusinessBuilders). Проєкт не пов’язаний
із проєктом REA і не схвалений ним.

- [UPSTREAM.md](../../UPSTREAM.md): оригінальний проєкт, точний базовий коміт і як переносити подальші зміни REA.
- [REBRANDING.md](../../REBRANDING.md): що змінилося порівняно з REA, що лишилося незмінним заради сумісності і як знову перейменувати продукт.

## Участь у проєкті

Будемо раді вашій допомозі з R&R! [Створіть issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues),
щоб повідомити про помилку чи запропонувати функцію, або [надішліть pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls),
щоб покращити код чи документацію. Налаштування середовища розробки й перевірки
описано в [CONTRIBUTING.md](../../CONTRIBUTING.md), а рівні перевірки — в
[посібнику з тестування](../development/testing.md).

R&R існує завдяки всім, хто створював, тестував і покращував REA.

<a href="https://businessbuilders.github.io/rebuild-rebrand/contributors/">
  <img src="../../website/public/contributors/avatars.png" alt="Учасники REA" />
</a>

## Відмова від відповідальності

Рекомендації щодо відповідального використання див. у [DISCLAIMER.md](../../DISCLAIMER.md).

Позиція проєкту щодо незаконного або несанкціонованого використання
поширюється на всі версії R&R, канали поширення й платформи; кожна копія
зберігає застосовні до неї ліцензії.

R&R призначений для законних досліджень, навчання, забезпечення сумісності,
збереження програм і аналізу програм, якими ви володієте або які вам дозволено
вивчати.

## Ліцензія

[MIT](../../LICENSE)

Код, написаний для R&R, поширюється за ліцензією MIT. Сторонні матеріали
зберігають власні ліцензії та повідомлення про авторські права; див.
[повідомлення про сторонні компоненти](../../THIRD_PARTY_NOTICES.md) — там
перелічено залежності, збережені тексти ліцензій і умови зовнішніх інструментів.

**Ви маєте законно отримати комерційні інструменти й мати право ними
користуватися**, зокрема IDA Pro та декомпіляторами Hex-Rays, Hopper і JEB,
відповідно до їхніх ліцензій. R&R не надає ліцензій, ключів чи прав на
активацію інструментів. Пробні й демонстраційні версії підпорядковуються
умовам постачальників, зокрема обмеженням щодо кількості користувачів, функцій,
автоматизації та поширення результатів. Зламані копії, викрадені ключі,
несанкціоноване передавання ключів і обхід ліцензійних обмежень не дозволені.
Ці вказівки не змінюють ліцензію MIT і ліцензії третіх сторін.
