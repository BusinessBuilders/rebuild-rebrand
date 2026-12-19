<div align="center">

<img src="../assets/rebuild-rebrand-logo.png" alt="Лого на Rebuild & Rebrand: монограмът R&R над името" width="200">

# Rebuild & Rebrand

**Understand. Reimagine. Rebuild.**

Видели сте функция, която ви харесва? Разберете как работи, чак до двоичния код.<br />
Попитайте своя агент за програмиране за приложение, игра или уебсайт. R&R му позволява да надникне вътре,<br />
да обясни как работи функцията, да покаже доказателствата и да изгради версия за вашия проект.

[![Лиценз MIT](https://img.shields.io/badge/license-MIT-4F8CFF?style=flat-square)](../../LICENSE)

<sub>[English](../../README.md) · [简体中文](README_zh.md) · [繁體中文](README_zh-TW.md) · [日本語](README_ja.md) · [한국어](README_ko.md) · [Türkçe](README_tr.md) · [Русский](README_ru.md) · [Tiếng Việt](README_vi.md) · [ไทย](README_th.md) · [Deutsch](README_de.md) · [Español](README_es.md) · [Français](README_fr.md) · [Українська](README_uk.md) · [Polski](README_pl.md) · [Português (Brasil)](README_pt-BR.md) · [العربية](README_ar.md) · [فارسی](README_fa.md) · [Bahasa Indonesia](README_id.md) · [Italiano](README_it.md) · [Ελληνικά](README_el.md) · [മലയാളം](README_ml.md) · [Roman Urdu](README_ur-Latn.md) · [Română](README_ro.md) · **Български** · [हिन्दी](README_hi.md) · [Nederlands](README_nl.md) · [বাংলা](README_bn.md)</sub>

<a href="../../INSTALL.md"><img alt="Първи стъпки" src="https://img.shields.io/badge/Get%20started-4F8CFF?style=for-the-badge" height="40"></a> <a href="https://github.com/BusinessBuilders/rebuild-rebrand"><img alt="Вижте в GitHub" src="https://img.shields.io/badge/View%20on%20GitHub-23262D?style=for-the-badge&logo=github&logoColor=white" height="40"></a>

<br />

<img src="../assets/readme/hero.jpg" alt="Агентът за програмиране пита R&R какво прави /usr/bin/true. R&R отваря програмата в Hopper, намира входната точка на адрес 0x100000368 и показва двете инструкции: mov w0, #0x0 и ret. Програмата съобщава за успех и приключва." width="1000" />

<sub>R&R отваря истинска програма в Hopper за агент. Отговорът идва заедно с инструкциите зад него.</sub>

</div>

## Какво прави R&R

Видели сте в приложение функция, която искате във вашия продукт? Помолете
агента си да я проучи с R&R. Той може да разгледа приложението без изходния му
код, да обясни как работи функцията, да покаже доказателствата и да изгради
версия за вашия проект.

R&R свързва агента ви с инструменти за изследване на нативни бинарни файлове,
приложения на JavaScript и Electron, .NET асембли, Android приложения, фърмуер,
уебсайтове, както и записана активност по време на изпълнение и в мрежата.
Можете да използвате същите инструменти и от терминала. Анализът се изпълнява
на вашия компютър, а резултатите включват доказателствата и ограниченията зад
всеки извод.

## Инсталиране

Пакетът `rebuild-rebrand` в npm все още не е публикуван, затова днес R&R се
инсталира от изходния код. Когато имате инсталирани [Node.js](https://nodejs.org/)
и git, компилирайте го и добавете командата `rebuild-rebrand` във вашия `PATH`:

```bash
git clone https://github.com/BusinessBuilders/rebuild-rebrand.git
cd rebuild-rebrand
npm ci --include=dev
npm run build:cached
npm link
```

След това изпълнете `rebuild-rebrand setup` от доверена папка извън проекта,
който смятате да анализирате. Изберете агента си, одобрете плана за настройка и
рестартирайте агента. Настройката първо прави резервно копие на текущата ви
конфигурация. За нативен анализ може да се използва Hopper, Ghidra, IDA или
Kuna, ако имате някой от тях; след като ви попита, настройката може да
инсталира Hopper вместо вас. После продължете с
[първото си проучване](https://businessbuilders.github.io/rebuild-rebrand/first-investigation/).

[INSTALL.md](../../INSTALL.md) описва всяка стъпка, допълнителните инструменти
за анализ, обновяването и премахването. Изтегляйте R&R само от това хранилище.

Никога не сте използвали AI агент? Започнете с
[ръководството за начинаещи](https://businessbuilders.github.io/rebuild-rebrand/guides/new-to-ai-agents/).
Терминът ви е нов? Прочетете [какво е анализ на софтуер](https://businessbuilders.github.io/rebuild-rebrand/guides/what-is-software-analysis/).

Настройката работи с [поддържаните агенти](../getting-started/installation.md#supported-agents);
други агенти, които поддържат локални MCP сървъри, могат да използват
[ръчна регистрация](../getting-started/installation.md#mcp-registry).
[Ръководството за инсталиране](../getting-started/installation.md) описва и
обновяването и отстраняването на проблеми.

## Примери

Всеки пример започва с един въпрос към агент. Прочетете казуса, за да видите
какви доказателства върна R&R и как беше проверен резултатът.

### Играта с динозавъра: променете колко бързо тича

<a href="https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/"><img src="../assets/readme/dino.jpg" alt="Пресъздадената игра с динозавъра по средата на скок, с плъзгач за скоростта, до отговора на агента: скоростта започва от 6 и расте с 0,001 при всяко обновяване, докато е под 13." width="800" /></a>

Открийте правилото, което ускорява играта, после я пресъздайте с плъзгач за
скоростта. [Играйте пресъздадената игра](https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/)

### Notion: проследете копирането от страницата до клипборда

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/"><img src="../assets/readme/notion.jpg" alt="Пътят на копирането в Notion: от страницата през preload скрипта и главния процес до клипборда на Electron, свързани чрез канала notion:clipboard:write." width="800" /></a>

Проследете стъпка по стъпка как настолното приложение Notion копира текст и
HTML, с кода на всяка стъпка. [Прочетете казуса](https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/)

### Aegis: пресъздайте кодовете за вход на Android приложение

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/"><img src="../assets/readme/aegis.jpg" alt="Демонстрация, която превръща час от часовника в 30-секунден блок и шестцифрен код, до отговора на агента: приложението смесва номера на блока с ключа на акаунта." width="800" /></a>

Открийте как удостоверителят Aegis създава шестцифрените си кодове за вход,
после пресъздайте изчислението с часовник, който можете да местите. [Прочетете казуса](https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/)

### DX-Ball: възстановете разпределението на звука в игра

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/"><img src="../assets/readme/dx-ball.jpg" alt="Изчислението на звуковото разпределение в DX-Ball: от функцията на адрес 0x00406400 до поддържан C код, проверен спрямо 3205 оригинални случая." width="800" /></a>

Възстановете как позицията на тухлата определя откъде чувате удара и
проверете пресъздадения C код спрямо оригинала в 3205 случая.
[Прочетете казуса](https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/) ·
[Хранилище на реконструкцията](https://github.com/N0zoM1z0/dx-ball) от N0zoM1z0

### CTF: решете проверка на флаг

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/"><img src="../assets/readme/ctf.jpg" alt="Една от маските на проверката на флага избира една позиция, до отговора на агента: 26 маски дават 26 уравнения, а решението им дава флага." width="800" /></a>

Открийте проверките в задачата masked squares от DownUnderCTF, превърнете ги в
уравнения и потвърдете флага с оригиналната програма.
[Прочетете казуса](https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/)

### TH04: възстановете пръстените от куршуми в DOS игра

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/"><img src="../assets/readme/th04.jpg" alt="Два пръстена от по 16 куршума, единият неподвижен, а другият насочен към играча, разположени през 16 единици ъгъл." width="800" /></a>

Открийте как играта за PC-98 разполага пръстен от куршуми и го насочва към
играча. [Прочетете казуса](https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/) ·
[Хранилище на реконструкцията](https://github.com/N0zoM1z0/th04) от N0zoM1z0

[Вижте всички казуси](https://businessbuilders.github.io/rebuild-rebrand/showcase/)

Използвали сте R&R за нещо интересно? Споделете го в
[issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues) или
[pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls) с целта, въпроса си
и какво сте открили.

## Как работи R&R

1. **Вие питате** агента си за приложение, игра или уебсайт на компютъра ви.
2. **R&R надниква вътре** вместо агента ви с инструменти като Hopper, Ghidra
   или IDA и намира кода зад функцията.
3. **Агентът чете доказателствата**: кода, къде се използва и какво все още не
   е известно. Той може да задава на R&R допълнителни въпроси.
4. **Агентът използва наученото**, за да обясни функцията или да изгради и
   тества версия за вашия проект.

Агентите се свързват с R&R чрез MCP, а инструментът за команден ред изпълнява
същите стъпки.

<a id="current-status"></a>

## Какво можете да анализирате

R&R обхваща нативни бинарни файлове, приложения на JavaScript и Electron,
уебсайтове, .NET асембли, Android приложения, фърмуер, както и записана
активност по време на изпълнение и в мрежата. Вижте
[поддържаните цели и изисквания](../reference/supported-targets.md)
и [ръководствата](https://businessbuilders.github.io/rebuild-rebrand/guides/).

<a id="choosing-a-deep-analysis-provider"></a>

За нативна декомпилация изберете доставчик, който поддържа формата на целта ви
и операционната система на компютъра. Вижте [избор на доставчик за задълбочен анализ](../reference/supported-targets.md#choosing-a-deep-analysis-provider).
Вече използвате Ghidra или IDA? Вижте [Ghidra или IDA с AI агент](https://businessbuilders.github.io/rebuild-rebrand/guides/ghidra-ida-ai-agent/).

## Какво още е включено

- **Инструмент за команден ред.** Изпълнете същия анализ от терминала,
  например `rebuild-rebrand analyze-javascript-application /path/to/app --json`.
  Вижте [ръководството за CLI и Evidence](../getting-started/cli.md).
- **Среди за упражнения на агенти.** Създайте локално копие на записана
  уеб сесия или настолно приложение за Linux, за да може агентът да упражни
  задача и да провери резултата си. Вижте
  [Създаване на RL среди с R&R](../agent-environments-quickstart.md).

## Въпроси

Чудите се дали ви трябва Hopper, дали приложението ви се качва някъде или
какво да правите, когато нещо се счупи? [Често задаваните въпроси](https://businessbuilders.github.io/rebuild-rebrand/faq/)
имат отговорите. За всичко друго отворете
[issue в GitHub](https://github.com/BusinessBuilders/rebuild-rebrand/issues).

## Документация

Започнете с [подробните ръководства](https://businessbuilders.github.io/rebuild-rebrand/guides/) на уебсайта.
За точните опции, предварителни изисквания и договори за резултатите:

- [Инсталиране и настройка](../getting-started/installation.md): регистрация на агенти, конфигуриране на доставчици, обновяване и деинсталиране.
- [Готовност и отстраняване на проблеми](../getting-started/installation.md#check-readiness-for-your-task): диагностика на един агент или двигател за анализ.
- [CLI и Evidence](../getting-started/cli.md): команди, избор на доставчик, снимки на състоянието, импорт/експорт и кодове на изход.
- [MCP договори](../reference/mcp-contracts.md) и [промптове за агенти](../getting-started/mcp-prompts.md): резултати от инструменти, сесии и водени проучвания.
- [Каталог на инструментите](../reference/mcp-contracts.md#generated-catalog): автоматично генериран списък на инструменти, доставчици и CLI команди.

Съобщавайте за уязвимости чрез [SECURITY.md](../../SECURITY.md).

## Основано на REA

Rebuild & Rebrand е независима дистрибуция, изградена от
[REA](https://github.com/morluto/rea) — инструментът с отворен код за анализ на
софтуер от [morluto](https://github.com/morluto), издаден под лиценза MIT.
Изградена е от къмита на REA `a8cfec48ca3761c1a8f73f336d2f784d07032c6e`
(версия 7.1.0).

Rebuild & Rebrand се поддържа от
[Business Builders](https://github.com/BusinessBuilders). Не е свързан с
проекта REA и не е одобрен от него.

- [UPSTREAM.md](../../UPSTREAM.md): оригиналният проект, точният базов къмит и как да се слеят следващите промени в REA.
- [REBRANDING.md](../../REBRANDING.md): какво се промени спрямо REA, какво остана същото заради съвместимостта и как продуктът да се преименува отново.

## Принос

Ще се радваме на помощта ви с R&R! [Отворете issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues),
за да съобщите за грешка или да предложите функция, или [изпратете pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls),
за да подобрите кода или документацията. Вижте [CONTRIBUTING.md](../../CONTRIBUTING.md)
за настройката на средата за разработка и проверките, както и
[ръководството за тестване](../development/testing.md) за нивата на проверка.

R&R съществува благодарение на всички, които изградиха, тестваха и подобриха REA.

<a href="https://businessbuilders.github.io/rebuild-rebrand/contributors/">
  <img src="../../website/public/contributors/avatars.png" alt="Сътрудници на REA" />
</a>

## Отказ от отговорност

Вижте [DISCLAIMER.md](../../DISCLAIMER.md) за насоки за отговорна употреба.

Позицията на проекта относно незаконна или неразрешена употреба обхваща всички
версии на R&R, канали за разпространение и платформи; всяко копие запазва
приложимите си лицензи.

R&R е предназначен за законни изследвания, обучение, оперативна съвместимост,
опазване на софтуер и анализ на софтуер, който притежавате или за който имате
разрешение да изследвате.

## Лиценз

[MIT](../../LICENSE)

Кодът, написан за R&R, е лицензиран под MIT. Материалите на трети страни
запазват собствените си лицензи и известия за авторски права; вижте
[известията за трети страни](../../THIRD_PARTY_NOTICES.md) за списъка със
зависимости, запазените текстове на лицензите и условията на външните
инструменти.

**Трябва да сте придобили законно търговските инструменти и да имате право да ги
използвате**, включително IDA Pro / декомпилаторите на Hex-Rays, Hopper и JEB,
съгласно приложимите им лицензи. R&R не предоставя лиценз, ключ или право на
активиране за никой инструмент. Пробните и демонстрационните версии остават
подчинени на условията на доставчиците, включително ограниченията за
потребители, функции, автоматизация и споделяне на резултати. Разбити копия,
откраднати ключове, неразрешено споделяне на ключове и заобикаляне на
лицензионни ограничения не са разрешени. Тези насоки не изменят лиценза MIT или
лицензите на трети страни.
