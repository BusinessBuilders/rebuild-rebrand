<div align="center">

<img src="../assets/rebuild-rebrand-logo.png" alt="Logo di Rebuild & Rebrand: il monogramma R&R sopra il nome" width="200">

# Rebuild & Rebrand

**Understand. Reimagine. Rebuild.**

Vedi una funzionalità che ti piace? Capisci come funziona, fino al livello binario.<br />
Chiedi al tuo agente di programmazione di un'app, un gioco o un sito web. R&R gli permette di guardarci dentro,<br />
spiegare come funziona una funzionalità, mostrare le prove e realizzarne una versione per il tuo progetto.

[![Licenza MIT](https://img.shields.io/badge/license-MIT-4F8CFF?style=flat-square)](../../LICENSE)

<sub>[English](../../README.md) · [简体中文](README_zh.md) · [繁體中文](README_zh-TW.md) · [日本語](README_ja.md) · [한국어](README_ko.md) · [Türkçe](README_tr.md) · [Русский](README_ru.md) · [Tiếng Việt](README_vi.md) · [ไทย](README_th.md) · [Deutsch](README_de.md) · [Español](README_es.md) · [Français](README_fr.md) · [Українська](README_uk.md) · [Polski](README_pl.md) · [Português (Brasil)](README_pt-BR.md) · [العربية](README_ar.md) · [فارسی](README_fa.md) · [Bahasa Indonesia](README_id.md) · **Italiano** · [Ελληνικά](README_el.md) · [മലയാളം](README_ml.md) · [Roman Urdu](README_ur-Latn.md) · [Română](README_ro.md) · [Български](README_bg.md) · [हिन्दी](README_hi.md) · [Nederlands](README_nl.md) · [বাংলা](README_bn.md)</sub>

<a href="../../INSTALL.md"><img alt="Inizia" src="https://img.shields.io/badge/Get%20started-4F8CFF?style=for-the-badge" height="40"></a> <a href="https://github.com/BusinessBuilders/rebuild-rebrand"><img alt="Vedi su GitHub" src="https://img.shields.io/badge/View%20on%20GitHub-23262D?style=for-the-badge&logo=github&logoColor=white" height="40"></a>

<br />

<img src="../assets/readme/hero.jpg" alt="Il tuo agente di programmazione chiede a R&R cosa fa /usr/bin/true. R&R lo apre in Hopper, trova il punto di ingresso a 0x100000368 e mostra le due istruzioni: mov w0, #0x0 e ret. Il programma segnala che è andato tutto bene ed esce." width="1000" />

<sub>R&R apre un programma reale in Hopper per un agente. La risposta arriva insieme alle istruzioni che la sostengono.</sub>

</div>

## Cosa fa R&R

Hai visto una funzionalità in un'app che vorresti nel tuo prodotto? Chiedi al
tuo agente di indagarla con R&R. Può ispezionare l'app senza il suo codice
sorgente, spiegare come funziona la funzionalità, mostrare le prove e
realizzarne una versione per il tuo progetto.

R&R collega il tuo agente a strumenti per ispezionare binari nativi, app
JavaScript ed Electron, assembly .NET, app Android, firmware, siti web e
attività di runtime e di rete registrate. Puoi usare gli stessi strumenti anche
dal terminale. L'analisi avviene sul tuo computer e i risultati includono le
prove e i limiti dietro ogni conclusione.

## Installazione

Il pacchetto npm `rebuild-rebrand` non è ancora pubblicato, quindi per ora R&R
si installa dai sorgenti. Con [Node.js](https://nodejs.org/) e git installati,
compilalo e aggiungi il comando `rebuild-rebrand` al tuo `PATH`:

```bash
git clone https://github.com/BusinessBuilders/rebuild-rebrand.git
cd rebuild-rebrand
npm ci --include=dev
npm run build:cached
npm link
```

Poi esegui `rebuild-rebrand setup` da una cartella attendibile, esterna al
progetto che vuoi analizzare. Scegli il tuo agente, approva il piano di
configurazione, poi riavvia l'agente. La configurazione salva prima una copia
di backup delle tue impostazioni attuali. L'analisi nativa può usare Hopper,
Ghidra, IDA o Kuna, se ne hai uno; la configurazione può installare Hopper per
te dopo avertelo chiesto. Poi segui la tua
[prima indagine](https://businessbuilders.github.io/rebuild-rebrand/first-investigation/).

[INSTALL.md](../../INSTALL.md) descrive ogni passaggio, gli strumenti di analisi
facoltativi, gli aggiornamenti e la rimozione. Scarica R&R solo da questo
repository.

Non hai mai usato un agente IA? Inizia dalla
[guida per principianti](https://businessbuilders.github.io/rebuild-rebrand/guides/new-to-ai-agents/).
Il termine ti è nuovo? Leggi [cos'è l'analisi del software](https://businessbuilders.github.io/rebuild-rebrand/guides/what-is-software-analysis/).

La configurazione funziona con gli [agenti supportati](../getting-started/installation.md#supported-agents);
gli altri agenti che supportano server MCP locali possono usare la
[registrazione manuale](../getting-started/installation.md#mcp-registry). La
[guida all'installazione](../getting-started/installation.md) spiega anche gli
aggiornamenti e la risoluzione dei problemi.

## Showcase

Ogni esempio parte da una sola domanda a un agente. Leggi il caso di studio per
vedere le prove restituite da R&R e come è stato verificato il risultato.

### Gioco del dinosauro: cambia la sua velocità

<a href="https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/"><img src="../assets/readme/dino.jpg" alt="Il gioco del dinosauro ricostruito a metà salto con un cursore della velocità, accanto alla risposta dell'agente: la velocità parte da 6 e cresce di 0,001 a ogni aggiornamento, finché resta sotto 13." width="800" /></a>

Trova la regola che fa accelerare il gioco, poi ricostruiscilo con un cursore
della velocità.
[Gioca alla versione ricostruita](https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/)

### Notion: segui una copia dalla pagina agli appunti

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/"><img src="../assets/readme/notion.jpg" alt="Il percorso dell'azione di copia di Notion, dalla pagina attraverso il preload e il processo principale fino agli appunti di Electron, collegati dal canale notion:clipboard:write." width="800" /></a>

Segui passo dopo passo come l'app desktop di Notion copia testo e HTML, con il
codice di ogni passaggio. [Leggi il caso di studio](https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/)

### Aegis: ricostruisci i codici di accesso di un'app Android

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/"><img src="../assets/readme/aegis.jpg" alt="Una demo che trasforma un orario in un blocco di 30 secondi e in un codice a sei cifre, accanto alla risposta dell'agente: l'app combina il numero del blocco con la chiave dell'account." width="800" /></a>

Scopri come l'autenticatore Aegis genera i suoi codici di accesso a sei cifre,
poi ricostruisci il calcolo con un orologio che puoi spostare.
[Leggi il caso di studio](https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/)

### DX-Ball: recupera la direzione del suono di un gioco

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/"><img src="../assets/readme/dx-ball.jpg" alt="Il calcolo della direzione del suono di DX-Ball, dalla funzione a 0x00406400 al codice C mantenuto e verificato su 3.205 casi originali." width="800" /></a>

Scopri come la posizione di un mattoncino decide da che lato senti il colpo, e
confronta il codice C ricostruito con l'originale in 3.205 casi.
[Leggi il caso di studio](https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/) ·
[Repository della ricostruzione](https://github.com/N0zoM1z0/dx-ball) di N0zoM1z0

### CTF: risolvi un controllo della flag

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/"><img src="../assets/readme/ctf.jpg" alt="Una delle maschere del controllo della flag che seleziona una sola posizione, accanto alla risposta dell'agente: 26 maschere danno 26 equazioni, e risolverle dà la flag." width="800" /></a>

Trova i controlli della sfida masked squares di DownUnderCTF, trasformali in
equazioni e conferma la flag con il programma originale.
[Leggi il caso di studio](https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/)

### TH04: recupera gli anelli di proiettili di un gioco DOS

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/"><img src="../assets/readme/th04.jpg" alt="Due anelli da 16 proiettili, uno fisso e uno mirato al giocatore, distanziati di 16 unità d'angolo." width="800" /></a>

Scopri come il gioco per PC-98 distanzia i proiettili di un anello e lo punta
verso il giocatore.
[Leggi il caso di studio](https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/) ·
[Repository della ricostruzione](https://github.com/N0zoM1z0/th04) di N0zoM1z0

[Vedi tutti i casi di studio](https://businessbuilders.github.io/rebuild-rebrand/showcase/)

Hai usato R&R su qualcosa di interessante? Condividilo in una
[issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues) o in una
[pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls) indicando il bersaglio, la
tua domanda e cosa hai scoperto.

## Come funziona R&R

1. **Fai una domanda** al tuo agente su un'app, un gioco o un sito web sul tuo
   computer.
2. **R&R ci guarda dentro** per il tuo agente, con strumenti come Hopper, Ghidra
   o IDA, e trova il codice dietro la funzionalità.
3. **Il tuo agente legge le prove**: il codice, dove viene usato e cosa è ancora
   sconosciuto. Può fare a R&R altre domande di approfondimento.
4. **Il tuo agente usa ciò che ha imparato** per spiegare la funzionalità, oppure
   per realizzarne e testarne una versione per il tuo progetto.

Gli agenti si collegano a R&R tramite MCP, e lo strumento da riga di comando
esegue gli stessi passaggi.

<a id="current-status"></a>

## Cosa puoi analizzare

R&R copre binari nativi, app JavaScript ed Electron, siti web, assembly .NET,
app Android, firmware e attività di runtime e di rete registrate. Vedi
[bersagli supportati e requisiti](../reference/supported-targets.md) e le
[guide](https://businessbuilders.github.io/rebuild-rebrand/guides/).

<a id="choosing-a-deep-analysis-provider"></a>

Per la decompilazione nativa, scegli un provider che supporti il formato del tuo
bersaglio e il tuo sistema operativo. Vedi
[scegliere un provider di analisi approfondita](../reference/supported-targets.md#choosing-a-deep-analysis-provider).
Usi già Ghidra o IDA? Vedi [usare Ghidra o IDA con un agente IA](https://businessbuilders.github.io/rebuild-rebrand/guides/ghidra-ida-ai-agent/).

## Incluso anche

- **Uno strumento da riga di comando.** Esegui la stessa analisi dal terminale,
  ad esempio `rebuild-rebrand analyze-javascript-application /path/to/app --json`.
  Vedi la [guida CLI ed Evidence](../getting-started/cli.md).
- **Ambienti di esercitazione per agenti.** Crea una copia locale di una sessione
  web registrata o di un'app desktop Linux, così un agente può esercitarsi su un
  compito e verificarne il risultato. Vedi
  [Creare ambienti RL con R&R](../agent-environments-quickstart.md).

## Domande

Ti chiedi se ti serve Hopper, se la tua app viene caricata online o cosa fare
quando qualcosa non funziona? Le [FAQ](https://businessbuilders.github.io/rebuild-rebrand/faq/)
hanno le risposte. Per tutto il resto, apri una
[issue su GitHub](https://github.com/BusinessBuilders/rebuild-rebrand/issues).

## Documentazione

Inizia dalle [guide pratiche del sito](https://businessbuilders.github.io/rebuild-rebrand/guides/).
Per opzioni esatte, prerequisiti e contratti dei risultati:

- [Installazione e configurazione](../getting-started/installation.md): registrazione degli agenti, configurazione dei provider, aggiornamenti e disinstallazione.
- [Prontezza e risoluzione dei problemi](../getting-started/installation.md#check-readiness-for-your-task): diagnostica un agente o un motore di analisi.
- [CLI ed Evidence](../getting-started/cli.md): comandi, selezione del provider, snapshot, importazione/esportazione e codici di uscita.
- [Contratti MCP](../reference/mcp-contracts.md) e [prompt per agenti](../getting-started/mcp-prompts.md): risultati degli strumenti, sessioni e indagini guidate.
- [Catalogo degli strumenti](../reference/mcp-contracts.md#generated-catalog): inventario generato di strumenti, provider e comandi CLI.

Segnala le vulnerabilità tramite [SECURITY.md](../../SECURITY.md).

## Basato su REA

Rebuild & Rebrand è una distribuzione indipendente costruita a partire da
[REA](https://github.com/morluto/rea), lo strumento open source di analisi del
software creato da [morluto](https://github.com/morluto) e rilasciato con
licenza MIT. È costruita a partire dal commit di REA
`a8cfec48ca3761c1a8f73f336d2f784d07032c6e` (versione 7.1.0).

Rebuild & Rebrand è mantenuto da
[Business Builders](https://github.com/BusinessBuilders). Non è affiliato al
progetto REA né approvato da esso.

- [UPSTREAM.md](../../UPSTREAM.md): il progetto originale, il commit di base esatto e come integrare le modifiche successive di REA.
- [REBRANDING.md](../../REBRANDING.md): cosa è cambiato rispetto a REA, cosa è rimasto uguale per compatibilità e come rinominare di nuovo il prodotto.

## Contribuire

Ci farebbe molto piacere il tuo aiuto con R&R! [Apri una issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues)
per segnalare un bug o suggerire una funzionalità, oppure
[invia una pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls) per migliorare il
codice o la documentazione. Vedi [CONTRIBUTING.md](../../CONTRIBUTING.md) per la
configurazione di sviluppo e i controlli, e la
[guida ai test](../development/testing.md) per le lane di verifica.

R&R esiste grazie a tutte le persone che hanno costruito, testato e migliorato REA.

<a href="https://businessbuilders.github.io/rebuild-rebrand/contributors/">
  <img src="../../website/public/contributors/avatars.png" alt="Contributori di REA" />
</a>

## Disclaimer

Consulta [DISCLAIMER.md](../../DISCLAIMER.md) per le indicazioni sull'uso responsabile.

La posizione del progetto sull'uso illegale o non autorizzato riguarda tutte le
versioni, i canali di distribuzione e le piattaforme di R&R; ogni copia mantiene
le licenze applicabili.

R&R è destinato alla ricerca, alla formazione, all’interoperabilità, alla
conservazione del software e all’analisi di software di tua proprietà o che sei
autorizzato a esaminare, nel rispetto della legge.

## Licenza

[MIT](../../LICENSE)

Il codice scritto per R&R è distribuito con licenza MIT. I materiali di terze
parti mantengono le proprie licenze e note di copyright; vedi le
[Note di terze parti](../../THIRD_PARTY_NOTICES.md) per l'elenco delle
dipendenze, i testi di licenza conservati e i termini degli strumenti esterni.

**Devi ottenere legalmente gli strumenti commerciali ed essere autorizzato a
usarli**, compresi i decompilatori IDA Pro / Hex-Rays, Hopper e JEB, secondo le
rispettive licenze. R&R non concede alcuna licenza, chiave o diritto di
attivazione per gli strumenti. Le versioni di prova e le demo restano soggette
ai termini del fornitore, comprese le limitazioni su utenti, funzionalità,
automazione e condivisione dei risultati. Copie craccate, chiavi rubate,
condivisione non autorizzata delle chiavi e aggiramento delle restrizioni di
licenza non sono consentiti. Queste indicazioni non modificano la licenza MIT né
le licenze di terze parti.
