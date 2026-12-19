<div align="center">

<img src="../assets/rebuild-rebrand-logo.png" alt="Логотип Rebuild & Rebrand: монограмма R&R над названием" width="200">

# Rebuild & Rebrand

**Understand. Reimagine. Rebuild.**

Увидели функцию, которая вам нравится? Разберитесь, как она работает, вплоть до двоичного кода.<br />
Спросите своего агента для программирования о приложении, игре или сайте. R&R позволяет ему заглянуть внутрь,<br />
объяснить, как работает функция, показать доказательства и сделать её версию для вашего проекта.

[![Лицензия MIT](https://img.shields.io/badge/license-MIT-4F8CFF?style=flat-square)](../../LICENSE)

<sub>[English](../../README.md) · [简体中文](README_zh.md) · [繁體中文](README_zh-TW.md) · [日本語](README_ja.md) · [한국어](README_ko.md) · [Türkçe](README_tr.md) · **Русский** · [Tiếng Việt](README_vi.md) · [ไทย](README_th.md) · [Deutsch](README_de.md) · [Español](README_es.md) · [Français](README_fr.md) · [Українська](README_uk.md) · [Polski](README_pl.md) · [Português (Brasil)](README_pt-BR.md) · [العربية](README_ar.md) · [فارسی](README_fa.md) · [Bahasa Indonesia](README_id.md) · [Italiano](README_it.md) · [Ελληνικά](README_el.md) · [മലയാളം](README_ml.md) · [Roman Urdu](README_ur-Latn.md) · [Română](README_ro.md) · [Български](README_bg.md) · [हिन्दी](README_hi.md) · [Nederlands](README_nl.md) · [বাংলা](README_bn.md)</sub>

<a href="../../INSTALL.md"><img alt="Начать" src="https://img.shields.io/badge/Get%20started-4F8CFF?style=for-the-badge" height="40"></a> <a href="https://github.com/BusinessBuilders/rebuild-rebrand"><img alt="Открыть на GitHub" src="https://img.shields.io/badge/View%20on%20GitHub-23262D?style=for-the-badge&logo=github&logoColor=white" height="40"></a>

<br />

<img src="../assets/readme/hero.jpg" alt="Агент для программирования спрашивает R&R, что делает /usr/bin/true. R&R открывает программу в Hopper, находит точку входа по адресу 0x100000368 и показывает две инструкции: mov w0, #0x0 и ret. Программа сообщает об успехе и завершается." width="1000" />

<sub>R&R открывает настоящую программу в Hopper для агента. Ответ приходит вместе с инструкциями, на которых он основан.</sub>

</div>

## Что делает R&R

Увидели в приложении функцию, которую хотите добавить в свой продукт? Попросите
агента исследовать её с помощью R&R. Он может изучить приложение без исходного
кода, объяснить, как работает функция, показать доказательства и сделать её
версию для вашего проекта.

R&R подключает вашего агента к инструментам для изучения нативных бинарных
файлов, приложений JavaScript и Electron, сборок .NET, Android-приложений,
прошивок, сайтов, а также записанной активности во время выполнения и в сети.
Те же инструменты можно использовать и из терминала. Анализ выполняется на
вашем компьютере, а результаты показывают доказательства и ограничения, на
которых основан каждый вывод.

## Установка

npm-пакет `rebuild-rebrand` пока не опубликован, поэтому сейчас R&R
устанавливается из исходного кода. Если у вас установлены
[Node.js](https://nodejs.org/) и git, соберите его и добавьте команду
`rebuild-rebrand` в `PATH`:

```bash
git clone https://github.com/BusinessBuilders/rebuild-rebrand.git
cd rebuild-rebrand
npm ci --include=dev
npm run build:cached
npm link
```

Затем выполните `rebuild-rebrand setup` в надёжной папке за пределами проекта,
который собираетесь анализировать. Выберите агента, одобрите план настройки и
перезапустите агента. Перед изменениями настройка делает резервную копию
текущей конфигурации. Для нативного анализа подойдёт Hopper, Ghidra, IDA или
Kuna, если один из них у вас уже есть; после вашего согласия настройка может
сама установить Hopper. Затем переходите к
[своему первому исследованию](https://businessbuilders.github.io/rebuild-rebrand/first-investigation/).

[INSTALL.md](../../INSTALL.md) описывает каждый шаг, дополнительные инструменты
анализа, обновление и удаление. Загружайте R&R только из этого репозитория.

Никогда не пользовались ИИ-агентом? Начните с
[руководства для новичков](https://businessbuilders.github.io/rebuild-rebrand/guides/new-to-ai-agents/).
Впервые слышите этот термин? Прочитайте, [что такое анализ программ](https://businessbuilders.github.io/rebuild-rebrand/guides/what-is-software-analysis/).

Настройка работает с [поддерживаемыми агентами](../getting-started/installation.md#supported-agents);
другие агенты, поддерживающие локальные MCP-серверы, могут использовать
[ручную регистрацию](../getting-started/installation.md#mcp-registry).
[Руководство по установке](../getting-started/installation.md) также
рассказывает об обновлениях и устранении неполадок.

## Примеры

Каждый пример начинается с одного вопроса агенту. Прочитайте разбор, чтобы
увидеть, какие доказательства вернул R&R и как проверялся результат.

### Игра с динозавриком: меняем скорость бега

<a href="https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/"><img src="../assets/readme/dino.jpg" alt="Пересобранная игра с динозавриком в прыжке и ползунком скорости, рядом ответ агента: скорость начинается с 6 и растёт на 0,001 при каждом обновлении, пока она ниже 13." width="800" /></a>

Найдите правило, по которому игра ускоряется, а затем пересоберите её с ползунком
скорости. [Сыграть в пересобранную игру](https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/)

### Notion: следим за копированием от страницы до буфера обмена

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/"><img src="../assets/readme/notion.jpg" alt="Путь действия копирования в Notion: от страницы через preload и главный процесс до буфера обмена Electron, связанный каналом notion:clipboard:write." width="800" /></a>

Шаг за шагом проследите, как настольное приложение Notion копирует текст и HTML,
с кодом на каждом шаге. [Читать разбор](https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/)

### Aegis: воссоздаём коды входа Android-приложения

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/"><img src="../assets/readme/aegis.jpg" alt="Демо, которое превращает время на часах в 30-секундный интервал и шестизначный код, рядом ответ агента: приложение смешивает номер интервала с ключом аккаунта." width="800" /></a>

Выясните, как аутентификатор Aegis создаёт шестизначные коды входа, а затем
воссоздайте этот расчёт с часами, которые можно переводить. [Читать разбор](https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/)

### DX-Ball: восстанавливаем панорамирование звука в игре

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/"><img src="../assets/readme/dx-ball.jpg" alt="Расчёт панорамирования звука в DX-Ball: от функции по адресу 0x00406400 до поддерживаемого кода на C, проверенного на 3205 исходных случаях." width="800" /></a>

Восстановите, как положение кирпича определяет, с какой стороны слышен удар, и
сравните пересобранный код на C с оригиналом в 3205 случаях.
[Читать разбор](https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/) ·
[Репозиторий реконструкции](https://github.com/N0zoM1z0/dx-ball) от N0zoM1z0

### CTF: решаем проверку флага

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/"><img src="../assets/readme/ctf.jpg" alt="Одна из масок проверки флага выбирает одну позицию, рядом ответ агента: 26 масок дают 26 уравнений, а их решение даёт флаг." width="800" /></a>

Найдите проверки в задании masked squares с DownUnderCTF, превратите их в
уравнения и подтвердите флаг с помощью исходной программы.
[Читать разбор](https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/)

### TH04: восстанавливаем кольца пуль в DOS-игре

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/"><img src="../assets/readme/th04.jpg" alt="Два кольца по 16 пуль: одно неподвижное, другое нацелено на игрока; между пулями 16 единиц угла." width="800" /></a>

Выясните, как игра для PC-98 расставляет пули по кольцу и нацеливает его на
игрока. [Читать разбор](https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/) ·
[Репозиторий реконструкции](https://github.com/N0zoM1z0/th04) от N0zoM1z0

[Все примеры](https://businessbuilders.github.io/rebuild-rebrand/showcase/)

Исследовали с помощью R&R что-то интересное? Расскажите об этом в
[issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues) или
[pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls): укажите цель, свой
вопрос и то, что вы нашли.

## Как работает R&R

1. **Вы спрашиваете** агента о приложении, игре или сайте на вашем компьютере.
2. **R&R заглядывает внутрь** для вашего агента с помощью таких инструментов,
   как Hopper, Ghidra или IDA, и находит код, стоящий за функцией.
3. **Агент читает доказательства**: код, места, где он используется, и то, что
   пока неизвестно. Он может задать R&R уточняющие вопросы.
4. **Агент использует полученные знания**, чтобы объяснить функцию или собрать
   и проверить её версию для вашего проекта.

Агенты подключаются к R&R через MCP, а инструмент командной строки выполняет те
же шаги.

<a id="current-status"></a>

## Что можно анализировать

R&R работает с нативными бинарными файлами, приложениями JavaScript и Electron,
сайтами, сборками .NET, Android-приложениями, прошивками, а также с записанной
активностью во время выполнения и в сети. См.
[поддерживаемые цели и требования](../reference/supported-targets.md)
и [руководства](https://businessbuilders.github.io/rebuild-rebrand/guides/).

<a id="choosing-a-deep-analysis-provider"></a>

Для нативной декомпиляции выберите провайдера, который поддерживает формат
вашей цели и ОС компьютера. См. [выбор провайдера глубокого анализа](../reference/supported-targets.md#choosing-a-deep-analysis-provider).
Уже пользуетесь Ghidra или IDA? См. [Ghidra или IDA вместе с ИИ-агентом](https://businessbuilders.github.io/rebuild-rebrand/guides/ghidra-ida-ai-agent/).

## Что ещё входит в комплект

- **Инструмент командной строки.** Тот же анализ можно запустить из терминала,
  например `rebuild-rebrand analyze-javascript-application /path/to/app --json`.
  См. [руководство по CLI и Evidence](../getting-started/cli.md).
- **Учебные среды для агентов.** Соберите локальную копию записанного
  веб-сеанса или настольного приложения для Linux, чтобы агент мог
  потренироваться на задаче и проверить результат. См.
  [Создание сред RL с R&R](../agent-environments-quickstart.md).

## Вопросы

Нужен ли вам Hopper, загружается ли куда-то ваше приложение, что делать, если
что-то сломалось? Ответы есть в [FAQ](https://businessbuilders.github.io/rebuild-rebrand/faq/).
По любым другим вопросам создайте
[issue на GitHub](https://github.com/BusinessBuilders/rebuild-rebrand/issues).

## Документация

Начните с [пошаговых руководств](https://businessbuilders.github.io/rebuild-rebrand/guides/) на сайте.
Точные параметры, предварительные требования и контракты результатов:

- [Установка и настройка](../getting-started/installation.md): регистрация агентов, настройка провайдеров, обновление и удаление.
- [Готовность и устранение неполадок](../getting-started/installation.md#check-readiness-for-your-task): диагностика одного агента или движка анализа.
- [CLI и Evidence](../getting-started/cli.md): команды, выбор провайдера, снимки, импорт и экспорт, коды завершения.
- [Контракты MCP](../reference/mcp-contracts.md) и [запросы для агентов](../getting-started/mcp-prompts.md): результаты инструментов, сеансы и пошаговые исследования.
- [Каталог инструментов](../reference/mcp-contracts.md#generated-catalog): автоматически созданный перечень инструментов, провайдеров и команд CLI.

Об уязвимостях сообщайте так, как описано в [SECURITY.md](../../SECURITY.md).

## Основано на REA

Rebuild & Rebrand — независимый дистрибутив, созданный на основе
[REA](https://github.com/morluto/rea), инструмента для анализа программ с
открытым исходным кодом от [morluto](https://github.com/morluto),
выпущенного под лицензией MIT. Он собран из коммита REA
`a8cfec48ca3761c1a8f73f336d2f784d07032c6e` (версия 7.1.0).

Rebuild & Rebrand поддерживает
[Business Builders](https://github.com/BusinessBuilders). Проект не связан с
проектом REA и не одобрен им.

- [UPSTREAM.md](../../UPSTREAM.md): исходный проект, точный базовый коммит и как переносить последующие изменения REA.
- [REBRANDING.md](../../REBRANDING.md): что изменилось по сравнению с REA, что осталось прежним ради совместимости и как снова переименовать продукт.

## Участие в проекте

Будем рады вашей помощи с R&R! [Создайте issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues),
чтобы сообщить об ошибке или предложить функцию, или [отправьте pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls),
чтобы улучшить код или документацию. Настройка среды разработки и проверки
описаны в [CONTRIBUTING.md](../../CONTRIBUTING.md), а уровни проверки — в
[руководстве по тестированию](../development/testing.md).

R&R существует благодаря всем, кто создавал, тестировал и улучшал REA.

<a href="https://businessbuilders.github.io/rebuild-rebrand/contributors/">
  <img src="../../website/public/contributors/avatars.png" alt="Участники REA" />
</a>

## Отказ от ответственности

Рекомендации по ответственному использованию см. в [DISCLAIMER.md](../../DISCLAIMER.md).

Позиция проекта в отношении незаконного или несанкционированного использования
распространяется на все версии R&R, каналы распространения и платформы; каждая
копия сохраняет применимые к ней лицензии.

R&R предназначен для законных исследований, обучения, обеспечения
совместимости, сохранения программ и анализа программ, которыми вы владеете
или которые вам разрешено изучать.

## Лицензия

[MIT](../../LICENSE)

Код, написанный для R&R, распространяется под лицензией MIT. Сторонние
материалы сохраняют собственные лицензии и уведомления об авторских правах; см.
[уведомления о сторонних компонентах](../../THIRD_PARTY_NOTICES.md) — там
перечислены зависимости, сохранённые тексты лицензий и условия внешних
инструментов.

**Вы должны законно получить коммерческие инструменты и иметь право их
использовать**, включая IDA Pro и декомпиляторы Hex-Rays, Hopper и JEB, в
соответствии с их лицензиями. R&R не предоставляет лицензий, ключей или прав на
активацию инструментов. Пробные и демонстрационные версии подчиняются условиям
поставщиков, включая ограничения на число пользователей, функции,
автоматизацию и распространение результатов. Взломанные копии, украденные
ключи, несанкционированная передача ключей и обход лицензионных ограничений не
допускаются. Эти указания не изменяют лицензию MIT и лицензии третьих сторон.
