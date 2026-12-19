<div align="center">

<img src="../assets/rebuild-rebrand-logo.png" alt="Logo Rebuild & Rebrand: monogram R&R nad nazwą" width="200">

# Rebuild & Rebrand

**Understand. Reimagine. Rebuild.**

Widzisz funkcję, która Ci się podoba? Dowiedz się, jak działa, aż do poziomu kodu binarnego.<br />
Zapytaj swojego agenta programistycznego o aplikację, grę lub stronę internetową. R&R pozwala mu zajrzeć do środka,<br />
wyjaśnić, jak działa dana funkcja, pokazać dowody i stworzyć jej wersję dla Twojego projektu.

[![Licencja MIT](https://img.shields.io/badge/license-MIT-4F8CFF?style=flat-square)](../../LICENSE)

<sub>[English](../../README.md) · [简体中文](README_zh.md) · [繁體中文](README_zh-TW.md) · [日本語](README_ja.md) · [한국어](README_ko.md) · [Türkçe](README_tr.md) · [Русский](README_ru.md) · [Tiếng Việt](README_vi.md) · [ไทย](README_th.md) · [Deutsch](README_de.md) · [Español](README_es.md) · [Français](README_fr.md) · [Українська](README_uk.md) · **Polski** · [Português (Brasil)](README_pt-BR.md) · [العربية](README_ar.md) · [فارسی](README_fa.md) · [Bahasa Indonesia](README_id.md) · [Italiano](README_it.md) · [Ελληνικά](README_el.md) · [മലയാളം](README_ml.md) · [Roman Urdu](README_ur-Latn.md) · [Română](README_ro.md) · [Български](README_bg.md) · [हिन्दी](README_hi.md) · [Nederlands](README_nl.md) · [বাংলা](README_bn.md)</sub>

<a href="../../INSTALL.md"><img alt="Zacznij" src="https://img.shields.io/badge/Get%20started-4F8CFF?style=for-the-badge" height="40"></a> <a href="https://github.com/BusinessBuilders/rebuild-rebrand"><img alt="Zobacz na GitHubie" src="https://img.shields.io/badge/View%20on%20GitHub-23262D?style=for-the-badge&logo=github&logoColor=white" height="40"></a>

<br />

<img src="../assets/readme/hero.jpg" alt="Twój agent programistyczny pyta R&R, co robi /usr/bin/true. R&R otwiera program w Hopperze, znajduje punkt wejścia pod adresem 0x100000368 i pokazuje dwie instrukcje: mov w0, #0x0 oraz ret. Program zgłasza powodzenie i kończy działanie." width="1000" />

<sub>R&R otwiera prawdziwy program w Hopperze na prośbę agenta. Odpowiedź zawiera instrukcje, na których się opiera.</sub>

</div>

## Co robi R&R

Widzisz w aplikacji funkcję, którą chcesz mieć we własnym produkcie? Poproś
swojego agenta, aby zbadał ją za pomocą R&R. Może przeanalizować aplikację bez
jej kodu źródłowego, wyjaśnić działanie funkcji, pokazać dowody i stworzyć jej
wersję dla Twojego projektu.

R&R łączy Twojego agenta z narzędziami do analizy natywnych plików binarnych,
aplikacji JavaScript i Electron, zestawów .NET, aplikacji na Androida,
oprogramowania układowego, stron internetowych oraz nagranej aktywności
programów i ruchu sieciowego. Z tych samych narzędzi możesz korzystać w
terminalu. Analiza odbywa się na Twoim komputerze, a wyniki zawierają dowody i
ograniczenia stojące za każdym wnioskiem.

## Instalacja

Pakiet npm `rebuild-rebrand` nie jest jeszcze opublikowany, więc na razie R&R
instaluje się ze źródeł. Gdy masz zainstalowane [Node.js](https://nodejs.org/)
i git, zbuduj projekt i dodaj polecenie `rebuild-rebrand` do swojej zmiennej
`PATH`:

```bash
git clone https://github.com/BusinessBuilders/rebuild-rebrand.git
cd rebuild-rebrand
npm ci --include=dev
npm run build:cached
npm link
```

Następnie uruchom `rebuild-rebrand setup` w zaufanym folderze poza projektem,
który chcesz analizować. Wybierz swojego agenta, zatwierdź plan konfiguracji, a
następnie uruchom agenta ponownie. Konfigurator najpierw tworzy kopię zapasową
Twojej obecnej konfiguracji. Analiza kodu natywnego może korzystać z Hoppera,
Ghidry, IDA lub Kuna, jeśli masz któreś z nich; konfigurator może też
zainstalować Hoppera po uzyskaniu Twojej zgody. Potem przejdź przez
[swoje pierwsze badanie](https://businessbuilders.github.io/rebuild-rebrand/first-investigation/).

[INSTALL.md](../../INSTALL.md) opisuje każdy krok, opcjonalne narzędzia analizy,
aktualizacje i usuwanie. Pobieraj R&R wyłącznie z tego repozytorium.

Nigdy nie korzystałeś z agenta AI? Zacznij od
[przewodnika dla początkujących](https://businessbuilders.github.io/rebuild-rebrand/guides/new-to-ai-agents/).
Pierwszy raz słyszysz ten termin? Przeczytaj, [czym jest analiza oprogramowania](https://businessbuilders.github.io/rebuild-rebrand/guides/what-is-software-analysis/).

Konfigurator działa z [obsługiwanymi agentami](../getting-started/installation.md#supported-agents);
inni agenci obsługujący lokalne serwery MCP mogą skorzystać z
[ręcznej rejestracji](../getting-started/installation.md#mcp-registry).
[Przewodnik instalacji](../getting-started/installation.md) opisuje też
aktualizacje i rozwiązywanie problemów.

## Przykłady zastosowań

Każdy przykład zaczyna się od jednego pytania zadanego agentowi. Przeczytaj
studium przypadku, aby zobaczyć dowody zwrócone przez R&R i sposób sprawdzenia
wyniku.

### Gra z dinozaurem: zmień szybkość gry

<a href="https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/"><img src="../assets/readme/dino.jpg" alt="Odtworzona gra z dinozaurem w trakcie skoku, z suwakiem szybkości, obok odpowiedzi agenta: szybkość zaczyna się od 6 i rośnie o 0,001 przy każdej aktualizacji, dopóki jest poniżej 13." width="800" /></a>

Znajdź regułę, która przyspiesza grę, a potem odtwórz ją z suwakiem szybkości.
[Zagraj w odtworzoną grę](https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/)

### Notion: prześledź kopiowanie od strony do schowka

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/"><img src="../assets/readme/notion.jpg" alt="Droga akcji kopiowania w Notion: od strony przez preload i proces główny aż do schowka Electron, połączona kanałem notion:clipboard:write." width="800" /></a>

Prześledź krok po kroku, jak aplikacja Notion na komputer kopiuje tekst i HTML,
z kodem na każdym etapie. [Przeczytaj studium przypadku](https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/)

### Aegis: odtwórz kody logowania aplikacji na Androida

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/"><img src="../assets/readme/aegis.jpg" alt="Demo, które zamienia godzinę na 30-sekundowy przedział i sześciocyfrowy kod, obok odpowiedzi agenta: aplikacja łączy numer przedziału z kluczem konta." width="800" /></a>

Dowiedz się, jak uwierzytelniacz Aegis tworzy sześciocyfrowe kody logowania, a
potem odtwórz te obliczenia z zegarem, który możesz przestawiać. [Przeczytaj studium przypadku](https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/)

### DX-Ball: odtwórz panoramowanie dźwięku w grze

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/"><img src="../assets/readme/dx-ball.jpg" alt="Obliczanie panoramy dźwięku w DX-Ball: od funkcji pod adresem 0x00406400 do utrzymywanego kodu C sprawdzonego na 3 205 przypadkach z oryginału." width="800" /></a>

Odtwórz, jak pozycja cegiełki decyduje o tym, z której strony słychać
uderzenie, i porównaj odtworzony kod C z oryginałem w 3 205 przypadkach.
[Przeczytaj studium przypadku](https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/) ·
[Repozytorium odtworzonej implementacji](https://github.com/N0zoM1z0/dx-ball) autorstwa N0zoM1z0

### CTF: rozwiąż program sprawdzający flagę

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/"><img src="../assets/readme/ctf.jpg" alt="Jedna z masek programu sprawdzającego flagę, wybierająca pojedynczą pozycję, obok odpowiedzi agenta: 26 masek daje 26 równań, a ich rozwiązanie daje flagę." width="800" /></a>

Znajdź warunki w zadaniu masked squares z DownUnderCTF, zamień je na równania
i potwierdź flagę w oryginalnym programie.
[Przeczytaj studium przypadku](https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/)

### TH04: odtwórz pierścienie pocisków w grze na DOS

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/"><img src="../assets/readme/th04.jpg" alt="Dwa pierścienie po 16 pocisków, jeden stały i jeden wycelowany w gracza, rozstawione co 16 jednostek kąta." width="800" /></a>

Dowiedz się, jak gra na PC-98 rozmieszcza pierścień pocisków i celuje nim w
gracza. [Przeczytaj studium przypadku](https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/) ·
[Repozytorium odtworzonej implementacji](https://github.com/N0zoM1z0/th04) autorstwa N0zoM1z0

[Zobacz wszystkie studia przypadków](https://businessbuilders.github.io/rebuild-rebrand/showcase/)

Użyłeś R&R do czegoś ciekawego? Podziel się tym w
[zgłoszeniu](https://github.com/BusinessBuilders/rebuild-rebrand/issues) lub
[pull requeście](https://github.com/BusinessBuilders/rebuild-rebrand/pulls), podając cel analizy,
swoje pytanie i to, czego się dowiedziałeś.

## Jak działa R&R

1. **Pytasz** swojego agenta o aplikację, grę lub stronę internetową na Twoim
   komputerze.
2. **R&R zagląda do środka** w imieniu agenta, korzystając z narzędzi takich
   jak Hopper, Ghidra czy IDA, i znajduje kod stojący za funkcją.
3. **Agent czyta dowody**: kod, miejsca, w których jest używany, i to, czego
   wciąż nie wiadomo. Może zadawać R&R kolejne pytania.
4. **Agent wykorzystuje zdobytą wiedzę**, aby wyjaśnić funkcję albo stworzyć i
   przetestować jej wersję dla Twojego projektu.

Agenci łączą się z R&R przez MCP, a narzędzie wiersza poleceń wykonuje te same
kroki.

<a id="current-status"></a>

## Co możesz analizować

R&R obsługuje natywne pliki binarne, aplikacje JavaScript i Electron, strony
internetowe, zestawy .NET, aplikacje na Androida, oprogramowanie układowe oraz
nagraną aktywność programów i ruch sieciowy. Zobacz
[obsługiwane formaty i wymagania](../reference/supported-targets.md) oraz
[przewodniki](https://businessbuilders.github.io/rebuild-rebrand/guides/).

<a id="choosing-a-deep-analysis-provider"></a>

Do dekompilacji kodu natywnego wybierz dostawcę analizy, który obsługuje format
Twojego celu i Twój system operacyjny. Zobacz
[wybór dostawcy dogłębnej analizy](../reference/supported-targets.md#choosing-a-deep-analysis-provider).
Używasz już Ghidry lub IDA? Zobacz [Ghidra lub IDA z agentem AI](https://businessbuilders.github.io/rebuild-rebrand/guides/ghidra-ida-ai-agent/).

## Co jeszcze znajdziesz

- **Narzędzie wiersza poleceń.** Uruchom tę samą analizę w terminalu, na
  przykład `rebuild-rebrand analyze-javascript-application /path/to/app --json`.
  Zobacz [przewodnik CLI i Evidence](../getting-started/cli.md).
- **Środowiska ćwiczeniowe dla agentów.** Zbuduj lokalną kopię nagranej sesji
  internetowej lub aplikacji na pulpit systemu Linux, aby agent mógł ćwiczyć
  zadanie i sprawdzać wynik. Zobacz
  [Tworzenie środowisk RL z R&R](../agent-environments-quickstart.md).

## Pytania

Zastanawiasz się, czy potrzebujesz Hoppera, czy Twoja aplikacja jest gdzieś
wysyłana albo co zrobić, gdy coś przestanie działać? Odpowiedzi znajdziesz w
[FAQ](https://businessbuilders.github.io/rebuild-rebrand/faq/). We wszystkich
innych sprawach otwórz
[zgłoszenie na GitHubie](https://github.com/BusinessBuilders/rebuild-rebrand/issues).

## Dokumentacja

Zacznij od [przewodników z przykładami](https://businessbuilders.github.io/rebuild-rebrand/guides/) na
stronie internetowej. Dokładne opcje, wymagania wstępne i kontrakty wyników
opisano tutaj:

- [Instalacja i konfiguracja](../getting-started/installation.md): rejestracja agentów, konfiguracja dostawców analizy, aktualizacje i odinstalowanie.
- [Gotowość i rozwiązywanie problemów](../getting-started/installation.md#check-readiness-for-your-task): diagnostyka jednego agenta lub silnika analizy.
- [CLI i Evidence](../getting-started/cli.md): polecenia, wybór dostawcy, migawki, import/eksport i kody zakończenia.
- [Kontrakty MCP](../reference/mcp-contracts.md) i [prompty dla agentów](../getting-started/mcp-prompts.md): wyniki narzędzi, sesje i prowadzone analizy.
- [Katalog narzędzi](../reference/mcp-contracts.md#generated-catalog): generowany wykaz narzędzi, dostawców i poleceń CLI.

Zgłaszaj podatności zgodnie z [SECURITY.md](../../SECURITY.md).

## Na podstawie REA

Rebuild & Rebrand to niezależna dystrybucja zbudowana na podstawie
[REA](https://github.com/morluto/rea), otwartoźródłowego narzędzia do analizy
oprogramowania autorstwa [morluto](https://github.com/morluto), wydanego na
licencji MIT. Bazuje na commicie REA
`a8cfec48ca3761c1a8f73f336d2f784d07032c6e` (wersja 7.1.0).

Rebuild & Rebrand rozwija
[Business Builders](https://github.com/BusinessBuilders). Projekt nie jest
powiązany z projektem REA ani przez niego popierany.

- [UPSTREAM.md](../../UPSTREAM.md): oryginalny projekt, dokładny commit bazowy i sposób scalania późniejszych zmian z REA.
- [REBRANDING.md](../../REBRANDING.md): co zmieniło się względem REA, co pozostało bez zmian ze względu na zgodność i jak ponownie zmienić nazwę produktu.

## Współtworzenie

Chętnie przyjmiemy Twoją pomoc w rozwoju R&R! [Otwórz zgłoszenie](https://github.com/BusinessBuilders/rebuild-rebrand/issues),
aby poinformować o błędzie lub zaproponować funkcję, albo
[wyślij pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls) z ulepszeniami kodu
lub dokumentacji. Zobacz [CONTRIBUTING.md](../../CONTRIBUTING.md), aby poznać
konfigurację środowiska programistycznego i kontrole, oraz
[przewodnik testowania](../development/testing.md), aby poznać ścieżki
weryfikacji.

R&R istnieje dzięki wszystkim, którzy zbudowali, przetestowali i ulepszyli REA.

<a href="https://businessbuilders.github.io/rebuild-rebrand/contributors/">
  <img src="../../website/public/contributors/avatars.png" alt="Współtwórcy REA" />
</a>

## Zastrzeżenie

Wskazówki dotyczące odpowiedzialnego korzystania znajdziesz w
[DISCLAIMER.md](../../DISCLAIMER.md).

Stanowisko projektu wobec nielegalnego lub nieuprawnionego użycia obejmuje
wszystkie wersje R&R, kanały dystrybucji i platformy; każda kopia zachowuje
mające do niej zastosowanie licencje.

R&R służy zgodnym z prawem badaniom, edukacji, zapewnianiu interoperacyjności,
zachowaniu oprogramowania oraz analizie oprogramowania, które posiadasz lub
masz prawo badać.

## Licencja

[MIT](../../LICENSE)

Kod napisany przez twórców R&R jest objęty licencją MIT. Materiały stron
trzecich zachowują własne licencje i informacje o prawach autorskich; zobacz
[Informacje o materiałach stron trzecich](../../THIRD_PARTY_NOTICES.md), gdzie
znajdziesz wykaz zależności, zachowane teksty licencji i warunki narzędzi
zewnętrznych.

**Musisz legalnie uzyskać narzędzia komercyjne i mieć prawo do ich używania**,
w tym dekompilatorów IDA Pro / Hex-Rays, Hoppera i JEB, zgodnie z mającymi
zastosowanie licencjami. R&R nie udziela żadnej licencji na narzędzia, klucza
ani uprawnienia do aktywacji. Wersje próbne i demonstracyjne podlegają
warunkom dostawców, w tym ograniczeniom dotyczącym użytkowników, funkcji,
automatyzacji i udostępniania wyników. Złamane kopie, skradzione klucze,
nieuprawnione udostępnianie kluczy i obchodzenie ograniczeń licencyjnych są
niedozwolone. Te wskazówki nie zmieniają licencji MIT ani licencji stron
trzecich.
