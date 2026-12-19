<div align="center">

<img src="../assets/rebuild-rebrand-logo.png" alt="Logoul Rebuild & Rebrand: monograma R&R deasupra numelui" width="200">

# Rebuild & Rebrand

**Understand. Reimagine. Rebuild.**

Ai văzut o funcționalitate care îți place? Înțelege cum funcționează, până la nivel de cod binar.<br />
Întreabă-ți agentul de programare despre o aplicație, un joc sau un site web. R&R îl lasă să privească în interior,<br />
să explice cum funcționează o funcționalitate, să arate dovezile și să construiască o variantă pentru proiectul tău.

[![Licența MIT](https://img.shields.io/badge/license-MIT-4F8CFF?style=flat-square)](../../LICENSE)

<sub>[English](../../README.md) · [简体中文](README_zh.md) · [繁體中文](README_zh-TW.md) · [日本語](README_ja.md) · [한국어](README_ko.md) · [Türkçe](README_tr.md) · [Русский](README_ru.md) · [Tiếng Việt](README_vi.md) · [ไทย](README_th.md) · [Deutsch](README_de.md) · [Español](README_es.md) · [Français](README_fr.md) · [Українська](README_uk.md) · [Polski](README_pl.md) · [Português (Brasil)](README_pt-BR.md) · [العربية](README_ar.md) · [فارسی](README_fa.md) · [Bahasa Indonesia](README_id.md) · [Italiano](README_it.md) · [Ελληνικά](README_el.md) · [മലയാളം](README_ml.md) · [Roman Urdu](README_ur-Latn.md) · **Română** · [Български](README_bg.md) · [हिन्दी](README_hi.md) · [Nederlands](README_nl.md) · [বাংলা](README_bn.md)</sub>

<a href="../../INSTALL.md"><img alt="Începe aici" src="https://img.shields.io/badge/Get%20started-4F8CFF?style=for-the-badge" height="40"></a> <a href="https://github.com/BusinessBuilders/rebuild-rebrand"><img alt="Vezi pe GitHub" src="https://img.shields.io/badge/View%20on%20GitHub-23262D?style=for-the-badge&logo=github&logoColor=white" height="40"></a>

<br />

<img src="../assets/readme/hero.jpg" alt="Agentul tău de programare întreabă R&R ce face /usr/bin/true. R&R îl deschide în Hopper, găsește punctul de intrare la 0x100000368 și arată cele două instrucțiuni: mov w0, #0x0 și ret. Programul raportează succes și se închide." width="1000" />

<sub>R&R deschide un program real în Hopper pentru un agent. Răspunsul vine împreună cu instrucțiunile din spatele lui.</sub>

</div>

## Ce face R&R

Ai văzut într-o aplicație o funcționalitate pe care ai vrea să o ai în propriul
produs? Cere-i agentului tău să o investigheze cu R&R. Poate inspecta aplicația
fără codul ei sursă, poate explica cum funcționează acea funcționalitate, poate
arăta dovezile și poate construi o variantă pentru proiectul tău.

R&R conectează agentul tău la unelte pentru inspectarea fișierelor binare native,
a aplicațiilor JavaScript și Electron, a ansamblurilor .NET, a aplicațiilor
Android, a firmware-ului, a site-urilor web și a activității înregistrate în
timpul execuției și în rețea. Poți folosi aceleași unelte și din terminal.
Analiza rulează pe calculatorul tău, iar rezultatele includ dovezile și
limitările din spatele fiecărei concluzii.

## Instalare

Pachetul npm `rebuild-rebrand` nu este încă publicat, așa că deocamdată R&R se
instalează din sursă. Cu [Node.js](https://nodejs.org/) și git instalate,
construiește-l și pune comanda `rebuild-rebrand` în `PATH`-ul tău:

```bash
git clone https://github.com/BusinessBuilders/rebuild-rebrand.git
cd rebuild-rebrand
npm ci --include=dev
npm run build:cached
npm link
```

Apoi rulează `rebuild-rebrand setup` dintr-un director de încredere, aflat în
afara proiectului pe care vrei să-l analizezi. Alege agentul, aprobă planul de
configurare, apoi repornește agentul. Configurarea face mai întâi o copie de
siguranță a setărilor existente. Analiza nativă poate folosi Hopper, Ghidra,
IDA sau Kuna, dacă ai unul dintre ele; configurarea poate instala Hopper pentru
tine, după ce te întreabă. Apoi urmează
[prima ta investigație](https://businessbuilders.github.io/rebuild-rebrand/first-investigation/).

[INSTALL.md](../../INSTALL.md) descrie fiecare pas, uneltele de analiză opționale,
actualizările și dezinstalarea. Descarcă R&R doar din acest repository.

N-ai folosit niciodată un agent AI? Începe cu
[ghidul pentru începători](https://businessbuilders.github.io/rebuild-rebrand/guides/new-to-ai-agents/).
Termenul e nou pentru tine? Citește [ce este analiza software](https://businessbuilders.github.io/rebuild-rebrand/guides/what-is-software-analysis/).

Configurarea funcționează cu [agenții acceptați](../getting-started/installation.md#supported-agents);
alți agenți care acceptă servere MCP locale pot folosi
[înregistrarea manuală](../getting-started/installation.md#mcp-registry).
[Ghidul de instalare](../getting-started/installation.md) explică și actualizările
și rezolvarea problemelor.

## Studii de caz

Fiecare exemplu pornește de la o singură întrebare adresată unui agent. Citește
studiul de caz ca să vezi dovezile returnate de R&R și cum a fost verificat
rezultatul.

### Jocul cu dinozaurul: schimbă cât de repede merge

<a href="https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/"><img src="../assets/readme/dino.jpg" alt="Jocul cu dinozaurul reconstruit, în mijlocul unei sărituri, cu un cursor pentru viteză, lângă răspunsul agentului: viteza pornește de la 6 și crește cu 0,001 la fiecare actualizare, cât timp este sub 13." width="800" /></a>

Găsește regula care face jocul să se accelereze, apoi reconstruiește-l cu un
cursor pentru viteză. [Joacă jocul reconstruit](https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/)

### Notion: urmărește o copiere de pe pagină până în clipboard

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/"><img src="../assets/readme/notion.jpg" alt="Drumul acțiunii de copiere din Notion, de la pagină, prin preload și procesul principal, până la clipboardul Electron, legate prin canalul notion:clipboard:write." width="800" /></a>

Urmărește pas cu pas cum copiază aplicația desktop Notion text și HTML, cu codul
de la fiecare pas. [Citește studiul de caz](https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/)

### Aegis: reconstruiește codurile de autentificare ale unei aplicații Android

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/"><img src="../assets/readme/aegis.jpg" alt="O demonstrație care transformă o oră într-un interval de 30 de secunde și un cod de șase cifre, lângă răspunsul agentului: aplicația combină numărul intervalului cu cheia contului." width="800" /></a>

Află cum creează aplicația de autentificare Aegis codurile de șase cifre, apoi
reconstruiește calculul cu un ceas pe care îl poți muta.
[Citește studiul de caz](https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/)

### DX-Ball: recuperează panoramarea sunetului dintr-un joc

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/"><img src="../assets/readme/dx-ball.jpg" alt="Calculul panoramării sunetului din DX-Ball, de la funcția de la 0x00406400 până la codul C întreținut, verificat față de 3.205 cazuri originale." width="800" /></a>

Află cum poziția unei cărămizi decide din ce parte auzi lovitura și verifică
codul C reconstruit față de original în 3.205 cazuri.
[Citește studiul de caz](https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/) ·
[Repository-ul reconstrucției](https://github.com/N0zoM1z0/dx-ball) de N0zoM1z0

### CTF: rezolvă un verificator de flag

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/"><img src="../assets/readme/ctf.jpg" alt="Una dintre măștile verificatorului de flag, care selectează o singură poziție, lângă răspunsul agentului: 26 de măști dau 26 de ecuații, iar rezolvarea lor dă flagul." width="800" /></a>

Găsește verificările din provocarea cu pătrate mascate de la DownUnderCTF,
transformă-le în ecuații și confirmă flagul cu programul original.
[Citește studiul de caz](https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/)

### TH04: recuperează inelele de proiectile dintr-un joc DOS

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/"><img src="../assets/readme/th04.jpg" alt="Două inele de câte 16 proiectile, unul fix și unul îndreptat spre jucător, la distanță de 16 unități de unghi unul de altul." width="800" /></a>

Află cum distanțează jocul pentru PC-98 un inel de proiectile și cum îl îndreaptă
spre jucător. [Citește studiul de caz](https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/) ·
[Repository-ul reconstrucției](https://github.com/N0zoM1z0/th04) de N0zoM1z0

[Vezi toate studiile de caz](https://businessbuilders.github.io/rebuild-rebrand/showcase/)

Ai folosit R&R pentru ceva interesant? Povestește-ne într-un
[issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues) sau într-un
[pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls), cu ținta, întrebarea ta și
ce ai descoperit.

## Cum funcționează R&R

1. **Tu întrebi** agentul despre o aplicație, un joc sau un site web de pe
   calculatorul tău.
2. **R&R privește în interior** pentru agentul tău, cu unelte precum Hopper,
   Ghidra sau IDA, și găsește codul din spatele funcționalității.
3. **Agentul citește dovezile**: codul, locurile în care este folosit și ce nu se
   știe încă. Poate pune întrebări suplimentare lui R&R.
4. **Agentul folosește ce a aflat** ca să explice funcționalitatea sau ca să
   construiască și să testeze o variantă pentru proiectul tău.

Agenții se conectează la R&R prin MCP, iar unealta din linia de comandă parcurge
aceiași pași.

<a id="current-status"></a>

## Ce poți analiza

R&R acoperă fișiere binare native, aplicații JavaScript și Electron, site-uri web,
ansambluri .NET, aplicații Android, firmware, precum și activitatea înregistrată în
timpul execuției și în rețea. Consultă
[țintele acceptate și cerințele](../reference/supported-targets.md) și
[ghidurile](https://businessbuilders.github.io/rebuild-rebrand/guides/).

<a id="choosing-a-deep-analysis-provider"></a>

Pentru decompilarea nativă, alege un furnizor care acceptă formatul țintei și
sistemul de operare al calculatorului tău. Consultă
[alegerea unui furnizor de analiză aprofundată](../reference/supported-targets.md#choosing-a-deep-analysis-provider).
Folosești deja Ghidra sau IDA? Vezi [Ghidra sau IDA cu un agent AI](https://businessbuilders.github.io/rebuild-rebrand/guides/ghidra-ida-ai-agent/).

## Mai primești și

- **O unealtă pentru linia de comandă.** Rulează aceeași analiză din terminal, de
  exemplu `rebuild-rebrand analyze-javascript-application /path/to/app --json`.
  Consultă [ghidul CLI și Evidence](../getting-started/cli.md).
- **Medii de exersare pentru agenți.** Construiește o copie locală a unei sesiuni
  web înregistrate sau a unei aplicații desktop Linux, în care un agent poate
  exersa o sarcină și își poate verifica rezultatul. Consultă
  [Construiește medii RL cu R&R](../agent-environments-quickstart.md).

## Întrebări

Te întrebi dacă ai nevoie de Hopper, dacă aplicația ta este încărcată undeva sau ce
să faci când ceva nu merge? [Întrebările frecvente](https://businessbuilders.github.io/rebuild-rebrand/faq/)
au răspunsurile. Pentru orice altceva, deschide un
[issue pe GitHub](https://github.com/BusinessBuilders/rebuild-rebrand/issues).

## Documentație

Începe cu [ghidurile practice](https://businessbuilders.github.io/rebuild-rebrand/guides/) de pe site.
Pentru opțiunile exacte, cerințele preliminare și contractele rezultatelor:

- [Instalare și configurare](../getting-started/installation.md): înregistrarea agenților, configurarea furnizorilor, actualizări și dezinstalare.
- [Verificarea pregătirii și depanare](../getting-started/installation.md#check-readiness-for-your-task): diagnosticarea unui agent sau a unui motor de analiză.
- [CLI și Evidence](../getting-started/cli.md): comenzi, selectarea furnizorului, instantanee, import/export și coduri de ieșire.
- [Contracte MCP](../reference/mcp-contracts.md) și [prompturi pentru agenți](../getting-started/mcp-prompts.md): rezultatele uneltelor, sesiuni și investigații ghidate.
- [Catalogul uneltelor](../reference/mcp-contracts.md#generated-catalog): inventarul generat al uneltelor, furnizorilor și comenzilor CLI.

Raportează vulnerabilitățile conform [SECURITY.md](../../SECURITY.md).

## Bazat pe REA

Rebuild & Rebrand este o distribuție independentă construită pe baza
[REA](https://github.com/morluto/rea), unealta open source de analiză software
creată de [morluto](https://github.com/morluto) și publicată sub licența MIT.
Este construită pe baza commitului REA
`a8cfec48ca3761c1a8f73f336d2f784d07032c6e` (versiunea 7.1.0).

Rebuild & Rebrand este întreținut de
[Business Builders](https://github.com/BusinessBuilders). Nu este afiliat cu
proiectul REA și nici susținut de acesta.

- [UPSTREAM.md](../../UPSTREAM.md): proiectul original, commitul de bază exact și cum integrezi modificările ulterioare din REA.
- [REBRANDING.md](../../REBRANDING.md): ce s-a schimbat față de REA, ce a rămas la fel pentru compatibilitate și cum redenumești din nou produsul.

## Contribuții

Ne-ar bucura ajutorul tău la R&R! [Deschide un issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues)
ca să raportezi o eroare sau să propui o funcționalitate, ori
[trimite un pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls) ca să îmbunătățești
codul sau documentația. Consultă [CONTRIBUTING.md](../../CONTRIBUTING.md) pentru
pregătirea mediului de dezvoltare și verificări, și
[ghidul de testare](../development/testing.md) pentru categoriile de verificări.

R&R există datorită tuturor celor care au construit, testat și îmbunătățit REA.

<a href="https://businessbuilders.github.io/rebuild-rebrand/contributors/">
  <img src="../../website/public/contributors/avatars.png" alt="Colaboratorii REA" />
</a>

## Precizări privind utilizarea

Consultă [DISCLAIMER.md](../../DISCLAIMER.md) pentru îndrumări privind utilizarea responsabilă.

Poziția proiectului față de utilizarea ilegală sau neautorizată se aplică tuturor
versiunilor R&R, canalelor de distribuție și platformelor; fiecare copie își
păstrează licențele aplicabile.

R&R este destinat cercetării legale, educației, interoperabilității, conservării
software-ului și analizei programelor pe care le deții sau pe care ai autorizarea
să le examinezi.

## Licență

[MIT](../../LICENSE)

Codul scris în cadrul R&R este licențiat sub MIT. Materialele terților își păstrează
propriile licențe și mențiuni privind drepturile de autor; consultă
[mențiunile privind terții](../../THIRD_PARTY_NOTICES.md) pentru inventarul
dependențelor, textele licențelor păstrate și condițiile aplicabile uneltelor externe.

**Trebuie să obții legal uneltele comerciale și să ai dreptul să le folosești**,
inclusiv decompilatoarele IDA Pro / Hex-Rays, Hopper și JEB, în condițiile
licențelor aplicabile. R&R nu îți acordă nicio licență, cheie sau drept de activare
pentru aceste unelte. Versiunile de evaluare și demonstrative rămân supuse
condițiilor furnizorilor, inclusiv restricțiilor privind utilizatorii,
funcționalitățile, automatizarea și partajarea rezultatelor. Nu sunt autorizate
copiile piratate, cheile furate, partajarea neautorizată a cheilor sau ocolirea
restricțiilor de licențiere. Aceste îndrumări nu modifică licența MIT sau licențele terților.
