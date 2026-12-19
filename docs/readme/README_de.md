<div align="center">

<img src="../assets/rebuild-rebrand-logo.png" alt="Logo von Rebuild & Rebrand: das R&R-Monogramm über dem Namen" width="200">

# Rebuild & Rebrand

**Understand. Reimagine. Rebuild.**

Eine Funktion gefällt dir? Verstehe, wie sie funktioniert – bis hinunter auf die Binärebene.<br />
Frag deinen Coding-Agenten nach einer App, einem Spiel oder einer Website. Mit R&R kann er hineinschauen,<br />
erklären, wie eine Funktion arbeitet, die Belege zeigen und eine eigene Version für dein Projekt bauen.

[![MIT-Lizenz](https://img.shields.io/badge/license-MIT-4F8CFF?style=flat-square)](../../LICENSE)

<sub>[English](../../README.md) · [简体中文](README_zh.md) · [繁體中文](README_zh-TW.md) · [日本語](README_ja.md) · [한국어](README_ko.md) · [Türkçe](README_tr.md) · [Русский](README_ru.md) · [Tiếng Việt](README_vi.md) · [ไทย](README_th.md) · **Deutsch** · [Español](README_es.md) · [Français](README_fr.md) · [Українська](README_uk.md) · [Polski](README_pl.md) · [Português (Brasil)](README_pt-BR.md) · [العربية](README_ar.md) · [فارسی](README_fa.md) · [Bahasa Indonesia](README_id.md) · [Italiano](README_it.md) · [Ελληνικά](README_el.md) · [മലയാളം](README_ml.md) · [Roman Urdu](README_ur-Latn.md) · [Română](README_ro.md) · [Български](README_bg.md) · [हिन्दी](README_hi.md) · [Nederlands](README_nl.md) · [বাংলা](README_bn.md)</sub>

<a href="../../INSTALL.md"><img alt="Jetzt loslegen" src="https://img.shields.io/badge/Get%20started-4F8CFF?style=for-the-badge" height="40"></a> <a href="https://github.com/BusinessBuilders/rebuild-rebrand"><img alt="Auf GitHub ansehen" src="https://img.shields.io/badge/View%20on%20GitHub-23262D?style=for-the-badge&logo=github&logoColor=white" height="40"></a>

<br />

<img src="../assets/readme/hero.jpg" alt="Dein Coding-Agent fragt R&R, was /usr/bin/true macht. R&R öffnet das Programm in Hopper, findet den Einstiegspunkt bei 0x100000368 und zeigt die zwei Anweisungen: mov w0, #0x0 und ret. Das Programm meldet Erfolg und beendet sich." width="1000" />

<sub>R&R öffnet für einen Agenten ein echtes Programm in Hopper. Die Antwort kommt zusammen mit den Anweisungen, auf denen sie beruht.</sub>

</div>

## Was R&R macht

Du hast in einer App eine Funktion entdeckt, die du in deinem eigenen Produkt
haben möchtest? Bitte deinen Agenten, sie mit R&R zu untersuchen. Er kann die
App ohne ihren Quellcode untersuchen, erklären, wie die Funktion arbeitet, die
Belege zeigen und eine eigene Version für dein Projekt bauen.

R&R verbindet deinen Agenten mit Werkzeugen zum Untersuchen nativer
Binärdateien, von JavaScript- und Electron-Apps, .NET-Assemblies, Android-Apps,
Firmware, Websites sowie aufgezeichneter Laufzeit- und Netzwerkaktivität.
Dieselben Werkzeuge kannst du auch im Terminal nutzen. Die Analyse läuft auf
deinem Computer, und zu jeder Schlussfolgerung bekommst du die Belege und
Einschränkungen dazu.

## Installieren

Das npm-Paket `rebuild-rebrand` ist noch nicht veröffentlicht, deshalb wird R&R
derzeit aus dem Quellcode installiert. Wenn [Node.js](https://nodejs.org/) und
git installiert sind, baust du es und legst den Befehl `rebuild-rebrand` in
deinen `PATH`:

```bash
git clone https://github.com/BusinessBuilders/rebuild-rebrand.git
cd rebuild-rebrand
npm ci --include=dev
npm run build:cached
npm link
```

Führe danach `rebuild-rebrand setup` in einem vertrauenswürdigen Ordner
außerhalb des Projekts aus, das du untersuchen möchtest. Wähle deinen Agenten,
bestätige den Einrichtungsplan und starte deinen Agenten danach neu. Die
Einrichtung sichert zuerst deine bestehende Konfiguration. Für native Analysen
kann R&R Hopper, Ghidra, IDA oder Kuna nutzen, falls du eines davon hast; nach
Rückfrage kann die Einrichtung Hopper für dich installieren. Folge dann
[deiner ersten Untersuchung](https://businessbuilders.github.io/rebuild-rebrand/first-investigation/).

[INSTALL.md](../../INSTALL.md) beschreibt jeden Schritt, die optionalen
Analysewerkzeuge, Updates und das Entfernen. Lade R&R nur aus diesem
Repository.

Noch nie einen KI-Agenten benutzt? Beginne mit der
[Einsteigeranleitung](https://businessbuilders.github.io/rebuild-rebrand/guides/new-to-ai-agents/).
Neu bei dem Begriff? Lies, [was Softwareanalyse ist](https://businessbuilders.github.io/rebuild-rebrand/guides/what-is-software-analysis/).

Die Einrichtung funktioniert mit den [unterstützten Agenten](../getting-started/installation.md#supported-agents);
andere Agenten, die lokale MCP-Server unterstützen, können die
[manuelle Registrierung](../getting-started/installation.md#mcp-registry) nutzen.
Die [Installationsanleitung](../getting-started/installation.md) behandelt auch
Updates und Fehlerbehebung.

## Fallstudien

Jedes Beispiel beginnt mit einer einzigen Frage an einen Agenten. In der
Fallstudie siehst du, welche Belege R&R geliefert hat und wie das Ergebnis
überprüft wurde.

### Dinosaurier-Spiel: die Geschwindigkeit ändern

<a href="https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/"><img src="../assets/readme/dino.jpg" alt="Das nachgebaute Dinosaurier-Spiel mitten im Sprung mit einem Geschwindigkeitsregler, daneben die Antwort des Agenten: Die Geschwindigkeit beginnt bei 6 und steigt bei jeder Aktualisierung um 0,001, solange sie unter 13 liegt." width="800" /></a>

Finde die Regel, durch die das Spiel schneller wird, und baue es dann mit einem
Geschwindigkeitsregler nach.
[Das nachgebaute Spiel spielen](https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/)

### Notion: einen Kopiervorgang von der Seite bis zur Zwischenablage verfolgen

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/"><img src="../assets/readme/notion.jpg" alt="Der Weg von Notions Kopieraktion von der Seite über Preload und Hauptprozess bis zur Zwischenablage von Electron, verbunden über den Kanal notion:clipboard:write." width="800" /></a>

Verfolge Schritt für Schritt, wie die Desktop-App von Notion Text und HTML
kopiert, mit dem Code zu jedem Schritt.
[Fallstudie lesen](https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/)

### Aegis: die Anmeldecodes einer Android-App nachbauen

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/"><img src="../assets/readme/aegis.jpg" alt="Eine Demo, die eine Uhrzeit in einen 30-Sekunden-Block und einen sechsstelligen Code umrechnet, daneben die Antwort des Agenten: Die App verknüpft die Blocknummer mit dem Kontoschlüssel." width="800" /></a>

Finde heraus, wie der Authenticator Aegis seine sechsstelligen Anmeldecodes
erzeugt, und baue die Berechnung dann mit einer verstellbaren Uhr nach.
[Fallstudie lesen](https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/)

### DX-Ball: die Stereo-Verteilung der Spielgeräusche wiederherstellen

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/"><img src="../assets/readme/dx-ball.jpg" alt="Die Panning-Berechnung von DX-Ball, von der Funktion bei 0x00406400 bis zu gepflegtem C-Code, geprüft an 3.205 Fällen aus dem Original." width="800" /></a>

Finde heraus, wie die Position eines Steins bestimmt, von wo du den Treffer
hörst, und prüfe das nachgebaute C in 3.205 Fällen gegen das Original.
[Fallstudie lesen](https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/) ·
[Rekonstruktionsrepository](https://github.com/N0zoM1z0/dx-ball) von N0zoM1z0

### CTF: einen Flag-Prüfer lösen

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/"><img src="../assets/readme/ctf.jpg" alt="Eine der Masken des Flag-Prüfers, die eine einzelne Position auswählt, daneben die Antwort des Agenten: 26 Masken ergeben 26 Gleichungen, und deren Lösung ergibt die Flag." width="800" /></a>

Finde die Prüfungen in der Masked-Squares-Aufgabe von DownUnderCTF, mach daraus
Gleichungen und bestätige die Flag mit dem Originalprogramm.
[Fallstudie lesen](https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/)

### TH04: die Geschossringe eines DOS-Spiels wiederherstellen

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/"><img src="../assets/readme/th04.jpg" alt="Zwei Ringe aus je 16 Geschossen, einer fest und einer auf den Spieler gerichtet, im Abstand von 16 Winkeleinheiten." width="800" /></a>

Finde heraus, wie das PC-98-Spiel einen Ring aus Geschossen verteilt und auf den
Spieler richtet.
[Fallstudie lesen](https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/) ·
[Rekonstruktionsrepository](https://github.com/N0zoM1z0/th04) von N0zoM1z0

[Alle Fallstudien ansehen](https://businessbuilders.github.io/rebuild-rebrand/showcase/)

Hast du mit R&R etwas Spannendes untersucht? Teile es in einem
[Issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues) oder einem
[Pull Request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls) mit dem Ziel, deiner Frage
und dem, was du herausgefunden hast.

## So funktioniert R&R

1. **Du fragst** deinen Agenten nach einer App, einem Spiel oder einer Website
   auf deinem Computer.
2. **R&R schaut für deinen Agenten hinein**, mit Werkzeugen wie Hopper, Ghidra
   oder IDA, und findet den Code hinter der Funktion.
3. **Dein Agent liest die Belege**: den Code, wo er verwendet wird und was noch
   unbekannt ist. Er kann R&R weitere Fragen stellen.
4. **Dein Agent nutzt, was er gelernt hat**, um die Funktion zu erklären oder
   eine eigene Version für dein Projekt zu bauen und zu testen.

Agenten verbinden sich über MCP mit R&R, und das Kommandozeilenwerkzeug führt
dieselben Schritte aus.

<a id="current-status"></a>

## Was du analysieren kannst

R&R deckt native Binärdateien, JavaScript- und Electron-Apps, Websites,
.NET-Assemblies, Android-Apps, Firmware sowie aufgezeichnete Laufzeit- und
Netzwerkaktivität ab. Siehe
[unterstützte Ziele und Voraussetzungen](../reference/supported-targets.md) und
die [Anleitungen](https://businessbuilders.github.io/rebuild-rebrand/guides/).

<a id="choosing-a-deep-analysis-provider"></a>

Wähle für die native Dekompilierung einen Provider, der dein Zielformat und dein
Betriebssystem unterstützt. Siehe
[Analyseanbieter auswählen](../reference/supported-targets.md#choosing-a-deep-analysis-provider).
Du nutzt schon Ghidra oder IDA? Siehe [Ghidra oder IDA mit einem KI-Agenten nutzen](https://businessbuilders.github.io/rebuild-rebrand/guides/ghidra-ida-ai-agent/).

## Außerdem dabei

- **Ein Kommandozeilenwerkzeug.** Führe dieselbe Analyse in deinem Terminal aus,
  zum Beispiel `rebuild-rebrand analyze-javascript-application /path/to/app --json`.
  Siehe den [CLI- und Evidence-Leitfaden](../getting-started/cli.md).
- **Übungsumgebungen für Agenten.** Erstelle eine lokale Kopie einer
  aufgezeichneten Websitzung oder einer Linux-Desktop-App, damit ein Agent eine
  Aufgabe üben und sein Ergebnis prüfen kann. Siehe
  [RL-Umgebungen mit R&R erstellen](../agent-environments-quickstart.md).

## Fragen

Du fragst dich, ob du Hopper brauchst, ob deine App hochgeladen wird oder was du
tun kannst, wenn etwas nicht klappt? Die [FAQ](https://businessbuilders.github.io/rebuild-rebrand/faq/)
hat Antworten. Für alles andere öffne ein
[GitHub-Issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues).

## Dokumentation

Beginne mit den [praxisnahen Anleitungen](https://businessbuilders.github.io/rebuild-rebrand/guides/) auf der
Website. Genaue Optionen, Voraussetzungen und Ergebniskontrakte findest du hier:

- [Installation und Einrichtung](../getting-started/installation.md): Agentenregistrierung, Provider-Konfiguration, Updates und Deinstallation.
- [Bereitschaft und Fehlerbehebung](../getting-started/installation.md#check-readiness-for-your-task): Diagnose eines bestimmten Agenten oder einer Analyse-Engine.
- [CLI und Evidence](../getting-started/cli.md): Befehle, Provider-Auswahl, Snapshots, Import/Export und Exit-Status.
- [MCP-Kontrakte](../reference/mcp-contracts.md) und [Agenten-Prompts](../getting-started/mcp-prompts.md): Werkzeugergebnisse, Sitzungen und geführte Untersuchungen.
- [Werkzeugkatalog](../reference/mcp-contracts.md#generated-catalog): automatisch erzeugtes Verzeichnis von Werkzeugen, Providern und CLI-Befehlen.

Melde Sicherheitslücken gemäß [SECURITY.md](../../SECURITY.md).

## Basierend auf REA

Rebuild & Rebrand ist eine unabhängige Distribution auf Grundlage von
[REA](https://github.com/morluto/rea), dem Open-Source-Werkzeug zur
Softwareanalyse von [morluto](https://github.com/morluto), veröffentlicht unter
der MIT-Lizenz. Es basiert auf dem REA-Commit
`a8cfec48ca3761c1a8f73f336d2f784d07032c6e` (Version 7.1.0).

Rebuild & Rebrand wird von
[Business Builders](https://github.com/BusinessBuilders) gepflegt. Es ist weder
mit dem REA-Projekt verbunden noch von ihm befürwortet.

- [UPSTREAM.md](../../UPSTREAM.md): das Originalprojekt, der genaue Basis-Commit und wie du spätere Änderungen von REA übernimmst.
- [REBRANDING.md](../../REBRANDING.md): was sich gegenüber REA geändert hat, was für die Kompatibilität gleich geblieben ist und wie du das Produkt erneut umbenennst.

## Mitwirken

Wir freuen uns über deine Hilfe bei R&R! [Öffne ein Issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues),
um einen Fehler zu melden oder eine Funktion vorzuschlagen, oder
[sende einen Pull Request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls), um Code oder
Dokumentation zu verbessern. Die Entwicklungsumgebung und Prüfungen beschreibt
[CONTRIBUTING.md](../../CONTRIBUTING.md), die Verifikationspfade der
[Testleitfaden](../development/testing.md).

R&R gibt es dank allen, die REA aufgebaut, getestet und verbessert haben.

<a href="https://businessbuilders.github.io/rebuild-rebrand/contributors/">
  <img src="../../website/public/contributors/avatars.png" alt="Mitwirkende an REA" />
</a>

## Haftungsausschluss

Hinweise zur verantwortungsvollen Nutzung findest du in [DISCLAIMER.md](../../DISCLAIMER.md).

Die Haltung des Projekts zu illegaler oder unbefugter Nutzung gilt für alle
R&R-Versionen, Vertriebswege und Plattformen; jede Kopie behält ihre jeweils
geltenden Lizenzen.

R&R dient der rechtmäßigen Forschung, Bildung, Interoperabilität,
Softwareerhaltung und Analyse von Software, die dir gehört oder die du mit
entsprechender Genehmigung untersuchen darfst.

## Lizenz

[MIT](../../LICENSE)

Von R&R verfasster Code steht unter der MIT-Lizenz. Material von Dritten behält
seine eigenen Lizenzen und Urheberrechtsvermerke; siehe
[Hinweise zu Drittanbietern](../../THIRD_PARTY_NOTICES.md) für die Liste der
Abhängigkeiten, die beibehaltenen Lizenztexte und die Bedingungen externer
Werkzeuge.

**Kommerzielle Werkzeuge musst du rechtmäßig erwerben und zu ihrer Nutzung
berechtigt sein**, darunter IDA Pro / Hex-Rays-Decompiler, Hopper und JEB, gemäß
ihren jeweiligen Lizenzen. R&R gewährt keine Werkzeuglizenz, keinen Schlüssel
und keinen Anspruch auf Aktivierung. Test- und Demoversionen unterliegen
weiterhin den Bedingungen der Hersteller, einschließlich Einschränkungen bei
Nutzern, Funktionen, Automatisierung und der Weitergabe von Ausgaben. Gecrackte
Kopien, gestohlene Schlüssel, die unbefugte Weitergabe von Schlüsseln und das
Umgehen von Lizenzbeschränkungen sind nicht erlaubt. Dieser Hinweis ändert weder
die MIT-Lizenz noch Lizenzen Dritter.
