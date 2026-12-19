<div align="center">

<img src="../assets/rebuild-rebrand-logo.png" alt="Λογότυπο Rebuild & Rebrand: το μονόγραμμα R&R πάνω από το όνομα" width="200">

# Rebuild & Rebrand

**Understand. Reimagine. Rebuild.**

Βρήκες μια λειτουργία που σου αρέσει; Μάθε πώς λειτουργεί, μέχρι το επίπεδο του δυαδικού κώδικα.<br />
Ρώτησε τον agent σου για μια εφαρμογή, ένα παιχνίδι ή έναν ιστότοπο. Το R&R τού επιτρέπει να κοιτάξει μέσα,<br />
να εξηγήσει πώς λειτουργεί μια δυνατότητα, να δείξει τα τεκμήρια και να φτιάξει μια εκδοχή της για το έργο σου.

[![Άδεια MIT](https://img.shields.io/badge/license-MIT-4F8CFF?style=flat-square)](../../LICENSE)

<sub>[English](../../README.md) · [简体中文](README_zh.md) · [繁體中文](README_zh-TW.md) · [日本語](README_ja.md) · [한국어](README_ko.md) · [Türkçe](README_tr.md) · [Русский](README_ru.md) · [Tiếng Việt](README_vi.md) · [ไทย](README_th.md) · [Deutsch](README_de.md) · [Español](README_es.md) · [Français](README_fr.md) · [Українська](README_uk.md) · [Polski](README_pl.md) · [Português (Brasil)](README_pt-BR.md) · [العربية](README_ar.md) · [فارسی](README_fa.md) · [Bahasa Indonesia](README_id.md) · [Italiano](README_it.md) · **Ελληνικά** · [മലയാളം](README_ml.md) · [Roman Urdu](README_ur-Latn.md) · [Română](README_ro.md) · [Български](README_bg.md) · [हिन्दी](README_hi.md) · [Nederlands](README_nl.md) · [বাংলা](README_bn.md)</sub>

<a href="../../INSTALL.md"><img alt="Ξεκίνα" src="https://img.shields.io/badge/Get%20started-4F8CFF?style=for-the-badge" height="40"></a> <a href="https://github.com/BusinessBuilders/rebuild-rebrand"><img alt="Δες το στο GitHub" src="https://img.shields.io/badge/View%20on%20GitHub-23262D?style=for-the-badge&logo=github&logoColor=white" height="40"></a>

<br />

<img src="../assets/readme/hero.jpg" alt="Ο agent σου ρωτά το R&R τι κάνει το /usr/bin/true. Το R&R το ανοίγει στο Hopper, βρίσκει το σημείο εισόδου στο 0x100000368 και δείχνει τις δύο εντολές: mov w0, #0x0 και ret. Το πρόγραμμα αναφέρει επιτυχία και τερματίζει." width="1000" />

<sub>Το R&R ανοίγει ένα πραγματικό πρόγραμμα στο Hopper για έναν agent. Η απάντηση συνοδεύεται από τις εντολές στις οποίες βασίζεται.</sub>

</div>

## Τι κάνει το R&R

Είδες σε μια εφαρμογή μια λειτουργία που θα ήθελες στο δικό σου προϊόν; Ζήτησε
από τον agent σου να τη διερευνήσει με το R&R. Μπορεί να εξετάσει την εφαρμογή
χωρίς τον πηγαίο κώδικά της, να εξηγήσει πώς λειτουργεί η δυνατότητα, να δείξει
τα τεκμήρια και να φτιάξει μια εκδοχή της για το έργο σου.

Το R&R συνδέει τον agent σου με εργαλεία εξέτασης δυαδικών αρχείων με κώδικα
μηχανής, εφαρμογών JavaScript και Electron, assemblies .NET, εφαρμογών Android,
firmware, ιστοτόπων και καταγεγραμμένης δραστηριότητας εκτέλεσης και δικτύου.
Μπορείς να χρησιμοποιήσεις τα ίδια εργαλεία και από το τερματικό σου. Η ανάλυση
γίνεται στον υπολογιστή σου και τα αποτελέσματα περιλαμβάνουν τα τεκμήρια και
τους περιορισμούς πίσω από κάθε συμπέρασμα.

## Εγκατάσταση

Το πακέτο npm `rebuild-rebrand` δεν έχει δημοσιευτεί ακόμη, οπότε προς το παρόν
το R&R εγκαθίσταται από τον πηγαίο κώδικα. Με εγκατεστημένα το
[Node.js](https://nodejs.org/) και το git, μεταγλώττισέ το και πρόσθεσε την
εντολή `rebuild-rebrand` στο `PATH` σου:

```bash
git clone https://github.com/BusinessBuilders/rebuild-rebrand.git
cd rebuild-rebrand
npm ci --include=dev
npm run build:cached
npm link
```

Μετά εκτέλεσε `rebuild-rebrand setup` από έναν έμπιστο φάκελο έξω από το έργο
που θέλεις να αναλύσεις. Διάλεξε τον agent σου, ενέκρινε το σχέδιο εγκατάστασης
και μετά επανεκκίνησε τον agent σου. Η εγκατάσταση κρατά πρώτα αντίγραφο
ασφαλείας των υπαρχουσών ρυθμίσεών σου. Η ανάλυση κώδικα μηχανής μπορεί να
χρησιμοποιήσει το Hopper, το Ghidra, το IDA ή το Kuna αν έχεις κάποιο από αυτά·
η εγκατάσταση μπορεί να εγκαταστήσει το Hopper για σένα, αφού σε ρωτήσει. Μετά
ακολούθησε [την πρώτη σου διερεύνηση](https://businessbuilders.github.io/rebuild-rebrand/first-investigation/).

Το [INSTALL.md](../../INSTALL.md) περιγράφει κάθε βήμα, τα προαιρετικά εργαλεία
ανάλυσης, τις ενημερώσεις και την αφαίρεση. Κατέβασε το R&R μόνο από αυτό το
αποθετήριο.

Δεν έχεις χρησιμοποιήσει ποτέ βοηθό ΤΝ; Ξεκίνα με τον
[οδηγό για αρχάριους](https://businessbuilders.github.io/rebuild-rebrand/guides/new-to-ai-agents/).
Ο όρος σού είναι καινούργιος; Διάβασε [τι είναι η ανάλυση λογισμικού](https://businessbuilders.github.io/rebuild-rebrand/guides/what-is-software-analysis/).

Η εγκατάσταση λειτουργεί με τους [υποστηριζόμενους agents](../getting-started/installation.md#supported-agents)·
άλλοι agents που υποστηρίζουν τοπικούς MCP servers μπορούν να χρησιμοποιήσουν τη
[μη αυτόματη καταχώριση](../getting-started/installation.md#mcp-registry). Ο
[οδηγός εγκατάστασης](../getting-started/installation.md) καλύπτει επίσης τις
ενημερώσεις και την αντιμετώπιση προβλημάτων.

## Παραδείγματα

Κάθε παράδειγμα ξεκινά με μία ερώτηση προς έναν agent. Διάβασε τη μελέτη
περίπτωσης για να δεις τα τεκμήρια που επέστρεψε το R&R και πώς ελέγχθηκε το
αποτέλεσμα.

### Παιχνίδι με τον δεινόσαυρο: άλλαξε πόσο γρήγορα τρέχει

<a href="https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/"><img src="../assets/readme/dino.jpg" alt="Το ανακατασκευασμένο παιχνίδι με τον δεινόσαυρο στη μέση ενός άλματος, με ρυθμιστικό ταχύτητας, δίπλα στην απάντηση του agent: η ταχύτητα ξεκινά από 6 και αυξάνεται κατά 0,001 σε κάθε ενημέρωση, όσο είναι κάτω από 13." width="800" /></a>

Βρες τον κανόνα που κάνει το παιχνίδι να επιταχύνει και μετά φτιάξ' το ξανά με
ρυθμιστικό ταχύτητας.
[Παίξε το ανακατασκευασμένο παιχνίδι](https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/)

### Notion: ακολούθησε μια αντιγραφή από τη σελίδα μέχρι το πρόχειρο

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/"><img src="../assets/readme/notion.jpg" alt="Η διαδρομή της ενέργειας αντιγραφής του Notion, από τη σελίδα μέσω του preload και της κύριας διεργασίας μέχρι το πρόχειρο του Electron, συνδεδεμένη μέσω του καναλιού notion:clipboard:write." width="800" /></a>

Δες βήμα βήμα πώς η εφαρμογή υπολογιστή του Notion αντιγράφει κείμενο και HTML,
με τον κώδικα σε κάθε βήμα.
[Διάβασε τη μελέτη περίπτωσης](https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/)

### Aegis: ξαναφτιάξε τους κωδικούς σύνδεσης μιας εφαρμογής Android

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/"><img src="../assets/readme/aegis.jpg" alt="Μια επίδειξη που μετατρέπει μια ώρα του ρολογιού σε διάστημα 30 δευτερολέπτων και σε εξαψήφιο κωδικό, δίπλα στην απάντηση του agent: η εφαρμογή συνδυάζει τον αριθμό του διαστήματος με το κλειδί του λογαριασμού." width="800" /></a>

Βρες πώς η εφαρμογή ταυτοποίησης Aegis δημιουργεί τους εξαψήφιους κωδικούς
σύνδεσης και μετά ξαναφτιάξε τον υπολογισμό με ένα ρολόι που μπορείς να
μετακινήσεις. [Διάβασε τη μελέτη περίπτωσης](https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/)

### DX-Ball: ανάκτησε τη στερεοφωνική θέση του ήχου ενός παιχνιδιού

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/"><img src="../assets/readme/dx-ball.jpg" alt="Ο υπολογισμός της στερεοφωνικής θέσης ήχου του DX-Ball, από τη συνάρτηση στο 0x00406400 μέχρι συντηρούμενο κώδικα C, ελεγμένο σε 3.205 αρχικές περιπτώσεις." width="800" /></a>

Ανάκτησε πώς η θέση ενός τούβλου καθορίζει από πού ακούς το χτύπημα και έλεγξε
τον ανακατασκευασμένο κώδικα C απέναντι στο πρωτότυπο σε 3.205 περιπτώσεις.
[Διάβασε τη μελέτη περίπτωσης](https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/) ·
[Αποθετήριο ανακατασκευής](https://github.com/N0zoM1z0/dx-ball) του N0zoM1z0

### CTF: λύσε έναν έλεγχο flag

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/"><img src="../assets/readme/ctf.jpg" alt="Μία από τις μάσκες του ελέγχου flag που επιλέγει μία μόνο θέση, δίπλα στην απάντηση του agent: 26 μάσκες δίνουν 26 εξισώσεις και η λύση τους δίνει το flag." width="800" /></a>

Βρες τους ελέγχους στην πρόκληση masked squares του DownUnderCTF, μετάτρεψέ τους
σε εξισώσεις και επιβεβαίωσε το flag με το αρχικό πρόγραμμα.
[Διάβασε τη μελέτη περίπτωσης](https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/)

### TH04: ανάκτησε τους δακτυλίους βλημάτων ενός παιχνιδιού DOS

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/"><img src="../assets/readme/th04.jpg" alt="Δύο δακτύλιοι των 16 βλημάτων, ένας σταθερός και ένας που στοχεύει τον παίκτη, με απόσταση 16 μονάδων γωνίας μεταξύ τους." width="800" /></a>

Βρες πώς το παιχνίδι PC-98 τοποθετεί σε απόσταση έναν δακτύλιο βλημάτων και τον
στρέφει προς τον παίκτη.
[Διάβασε τη μελέτη περίπτωσης](https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/) ·
[Αποθετήριο ανακατασκευής](https://github.com/N0zoM1z0/th04) του N0zoM1z0

[Δες όλες τις μελέτες περίπτωσης](https://businessbuilders.github.io/rebuild-rebrand/showcase/)

Χρησιμοποίησες το R&R σε κάτι ενδιαφέρον; Μοιράσου το σε ένα
[issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues) ή ένα
[pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls) με τον στόχο, την ερώτησή
σου και τι ανακάλυψες.

## Πώς λειτουργεί το R&R

1. **Ρωτάς** τον agent σου για μια εφαρμογή, ένα παιχνίδι ή έναν ιστότοπο στον
   υπολογιστή σου.
2. **Το R&R κοιτάζει μέσα** για λογαριασμό του agent σου, με εργαλεία όπως το
   Hopper, το Ghidra ή το IDA, και βρίσκει τον κώδικα πίσω από τη λειτουργία.
3. **Ο agent σου διαβάζει τα τεκμήρια**: τον κώδικα, πού χρησιμοποιείται και τι
   παραμένει άγνωστο. Μπορεί να κάνει στο R&R συμπληρωματικές ερωτήσεις.
4. **Ο agent σου αξιοποιεί όσα έμαθε** για να εξηγήσει τη λειτουργία ή για να
   φτιάξει και να δοκιμάσει μια εκδοχή της για το έργο σου.

Οι agents συνδέονται με το R&R μέσω MCP, και το εργαλείο γραμμής εντολών εκτελεί
τα ίδια βήματα.

<a id="current-status"></a>

## Τι μπορείς να αναλύσεις

Το R&R καλύπτει δυαδικά αρχεία με κώδικα μηχανής, εφαρμογές JavaScript και
Electron, ιστοτόπους, assemblies .NET, εφαρμογές Android, firmware, καθώς και
καταγεγραμμένη δραστηριότητα εκτέλεσης και δικτύου. Δες τους
[υποστηριζόμενους στόχους και τις απαιτήσεις](../reference/supported-targets.md)
και τους [οδηγούς](https://businessbuilders.github.io/rebuild-rebrand/guides/).

<a id="choosing-a-deep-analysis-provider"></a>

Για αποσυμπίληση κώδικα μηχανής, διάλεξε έναν πάροχο που υποστηρίζει τη μορφή
του στόχου σου και το λειτουργικό σύστημα του υπολογιστή σου. Δες την
[επιλογή παρόχου εις βάθος ανάλυσης](../reference/supported-targets.md#choosing-a-deep-analysis-provider).
Χρησιμοποιείς ήδη Ghidra ή IDA; Δες [Ghidra ή IDA με βοηθό ΤΝ](https://businessbuilders.github.io/rebuild-rebrand/guides/ghidra-ida-ai-agent/).

## Επίσης περιλαμβάνονται

- **Ένα εργαλείο γραμμής εντολών.** Εκτέλεσε την ίδια ανάλυση από το τερματικό
  σου, για παράδειγμα
  `rebuild-rebrand analyze-javascript-application /path/to/app --json`.
  Δες τον [οδηγό CLI και Evidence](../getting-started/cli.md).
- **Περιβάλλοντα εξάσκησης για agents.** Φτιάξε ένα τοπικό αντίγραφο μιας
  καταγεγραμμένης συνεδρίας ιστού ή μιας εφαρμογής επιφάνειας εργασίας Linux,
  ώστε ένας agent να εξασκηθεί σε μια εργασία και να ελέγξει το αποτέλεσμά του.
  Δες το [Δημιουργία περιβαλλόντων RL με το R&R](../agent-environments-quickstart.md).

## Ερωτήσεις

Αναρωτιέσαι αν χρειάζεσαι το Hopper, αν η εφαρμογή σου ανεβαίνει κάπου ή τι να
κάνεις όταν κάτι χαλάσει; Οι [Συχνές ερωτήσεις](https://businessbuilders.github.io/rebuild-rebrand/faq/)
έχουν απαντήσεις. Για οτιδήποτε άλλο, άνοιξε ένα
[issue στο GitHub](https://github.com/BusinessBuilders/rebuild-rebrand/issues).

## Τεκμηρίωση

Ξεκίνα από τους [οδηγούς με ολοκληρωμένα παραδείγματα](https://businessbuilders.github.io/rebuild-rebrand/guides/)
στον ιστότοπο. Για τις ακριβείς επιλογές, τις προϋποθέσεις και τις προδιαγραφές
των αποτελεσμάτων:

- [Εγκατάσταση και ρύθμιση](../getting-started/installation.md): καταχώριση agents, ρύθμιση παρόχων ανάλυσης, ενημερώσεις και απεγκατάσταση.
- [Έλεγχος ετοιμότητας και αντιμετώπιση προβλημάτων](../getting-started/installation.md#check-readiness-for-your-task): διάγνωση ενός agent ή μιας μηχανής ανάλυσης.
- [CLI και Evidence](../getting-started/cli.md): εντολές, επιλογή παρόχου, στιγμιότυπα, εισαγωγή/εξαγωγή και κωδικοί εξόδου.
- [Προδιαγραφές MCP](../reference/mcp-contracts.md) και [prompts για agents](../getting-started/mcp-prompts.md): αποτελέσματα εργαλείων, συνεδρίες και καθοδηγούμενες διερευνήσεις.
- [Κατάλογος εργαλείων](../reference/mcp-contracts.md#generated-catalog): αυτόματα παραγόμενος κατάλογος εργαλείων, παρόχων και εντολών CLI.

Ανάφερε ευπάθειες ακολουθώντας το [SECURITY.md](../../SECURITY.md).

## Βασισμένο στο REA

Το Rebuild & Rebrand είναι μια ανεξάρτητη διανομή που βασίζεται στο
[REA](https://github.com/morluto/rea), το εργαλείο ανάλυσης λογισμικού ανοιχτού
κώδικα του [morluto](https://github.com/morluto), που κυκλοφορεί με την άδεια
MIT. Βασίζεται στο commit του REA `a8cfec48ca3761c1a8f73f336d2f784d07032c6e`
(έκδοση 7.1.0).

Το Rebuild & Rebrand συντηρείται από την
[Business Builders](https://github.com/BusinessBuilders). Δεν συνδέεται με το
έργο REA ούτε έχει την έγκρισή του.

- [UPSTREAM.md](../../UPSTREAM.md): το αρχικό έργο, το ακριβές commit βάσης και πώς συγχωνεύεις τις μεταγενέστερες αλλαγές του REA.
- [REBRANDING.md](../../REBRANDING.md): τι άλλαξε σε σχέση με το REA, τι έμεινε ίδιο για λόγους συμβατότητας και πώς μετονομάζεις ξανά το προϊόν.

## Συνεισφορά

Θα χαρούμε να βοηθήσεις στο R&R! [Άνοιξε ένα issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues)
για να αναφέρεις ένα σφάλμα ή να προτείνεις μια λειτουργία, ή
[στείλε ένα pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls) για να
βελτιώσεις τον κώδικα ή την τεκμηρίωση. Δες το [CONTRIBUTING.md](../../CONTRIBUTING.md)
για τη ρύθμιση του περιβάλλοντος ανάπτυξης και τους ελέγχους, και τον
[οδηγό δοκιμών](../development/testing.md) για τις διαδικασίες επαλήθευσης.

Το R&R υπάρχει χάρη σε όλους όσοι έφτιαξαν, δοκίμασαν και βελτίωσαν το REA.

<a href="https://businessbuilders.github.io/rebuild-rebrand/contributors/">
  <img src="../../website/public/contributors/avatars.png" alt="Όσοι συνεισέφεραν στο REA" />
</a>

## Αποποίηση ευθύνης

Δες το [DISCLAIMER.md](../../DISCLAIMER.md) για οδηγίες υπεύθυνης χρήσης.

Η θέση του έργου σχετικά με την παράνομη ή μη εξουσιοδοτημένη χρήση ισχύει για
όλες τις εκδόσεις του R&R, τα κανάλια διανομής και τις πλατφόρμες. Κάθε
αντίγραφο διατηρεί τις άδειες που το διέπουν.

Το R&R προορίζεται για νόμιμη έρευνα, εκπαίδευση, διαλειτουργικότητα, διατήρηση
λογισμικού και ανάλυση λογισμικού που σου ανήκει ή για το οποίο έχεις άδεια
εξέτασης.

## Άδεια χρήσης

[MIT](../../LICENSE)

Ο κώδικας που έχει δημιουργηθεί για το R&R διατίθεται με την άδεια MIT. Το υλικό
τρίτων διατηρεί τις δικές του άδειες και δηλώσεις πνευματικών δικαιωμάτων. Δες
τις [δηλώσεις για υλικό τρίτων](../../THIRD_PARTY_NOTICES.md) για τον κατάλογο
εξαρτήσεων, τα διατηρημένα κείμενα αδειών και τους όρους των εξωτερικών
εργαλείων.

**Πρέπει να αποκτήσεις νόμιμα τα εμπορικά εργαλεία και να έχεις δικαίωμα χρήσης
τους**, συμπεριλαμβανομένων των IDA Pro / Hex-Rays decompilers, Hopper και JEB,
σύμφωνα με τις αντίστοιχες άδειές τους. Το R&R δεν παρέχει άδεια εργαλείου,
κλειδί ή δικαίωμα ενεργοποίησης. Οι δοκιμαστικές εκδόσεις και τα demos
εξακολουθούν να υπόκεινται στους όρους του προμηθευτή, συμπεριλαμβανομένων των
περιορισμών χρήστη, λειτουργιών, αυτοματοποίησης και κοινοποίησης αποτελεσμάτων.
Δεν επιτρέπονται σπασμένες εκδόσεις, κλεμμένα κλειδιά, μη εξουσιοδοτημένη
κοινοποίηση κλειδιών ή παράκαμψη περιορισμών αδειοδότησης. Αυτές οι οδηγίες δεν
τροποποιούν την άδεια MIT ή τις άδειες τρίτων.
