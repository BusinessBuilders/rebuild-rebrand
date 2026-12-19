<div align="center">

<img src="../assets/rebuild-rebrand-logo.png" alt="Logo de Rebuild & Rebrand : le monogramme R&R au-dessus du nom" width="200">

# Rebuild & Rebrand

**Understand. Reimagine. Rebuild.**

Repérez une fonctionnalité qui vous plaît. Comprenez son fonctionnement, jusqu'au niveau du binaire.<br />
Interrogez votre agent de code sur une application, un jeu ou un site web. R&R lui permet de regarder à l'intérieur,<br />
d'expliquer comment fonctionne une fonctionnalité, de montrer les preuves et d'en créer une version pour votre projet.

[![Licence MIT](https://img.shields.io/badge/license-MIT-4F8CFF?style=flat-square)](../../LICENSE)

<sub>[English](../../README.md) · [简体中文](README_zh.md) · [繁體中文](README_zh-TW.md) · [日本語](README_ja.md) · [한국어](README_ko.md) · [Türkçe](README_tr.md) · [Русский](README_ru.md) · [Tiếng Việt](README_vi.md) · [ไทย](README_th.md) · [Deutsch](README_de.md) · [Español](README_es.md) · **Français** · [Українська](README_uk.md) · [Polski](README_pl.md) · [Português (Brasil)](README_pt-BR.md) · [العربية](README_ar.md) · [فارسی](README_fa.md) · [Bahasa Indonesia](README_id.md) · [Italiano](README_it.md) · [Ελληνικά](README_el.md) · [മലയാളം](README_ml.md) · [Roman Urdu](README_ur-Latn.md) · [Română](README_ro.md) · [Български](README_bg.md) · [हिन्दी](README_hi.md) · [Nederlands](README_nl.md) · [বাংলা](README_bn.md)</sub>

<a href="../../INSTALL.md"><img alt="Commencer" src="https://img.shields.io/badge/Get%20started-4F8CFF?style=for-the-badge" height="40"></a> <a href="https://github.com/BusinessBuilders/rebuild-rebrand"><img alt="Voir sur GitHub" src="https://img.shields.io/badge/View%20on%20GitHub-23262D?style=for-the-badge&logo=github&logoColor=white" height="40"></a>

<br />

<img src="../assets/readme/hero.jpg" alt="Votre agent de code demande à R&R ce que fait /usr/bin/true. R&R l'ouvre dans Hopper, trouve le point d'entrée à 0x100000368 et montre les deux instructions : mov w0, #0x0 et ret. Le programme signale une réussite et se termine." width="1000" />

<sub>R&R ouvre un vrai programme dans Hopper pour un agent. La réponse s'accompagne des instructions qui la justifient.</sub>

</div>

## Ce que fait R&R

Vous avez repéré dans une application une fonctionnalité que vous aimeriez dans
votre propre produit ? Demandez à votre agent de l'étudier avec R&R. Il peut
inspecter l'application sans son code source, expliquer comment fonctionne la
fonctionnalité, montrer les preuves et en créer une version pour votre projet.

R&R relie votre agent à des outils capables d'inspecter des binaires natifs, des
applications JavaScript et Electron, des assemblys .NET, des applications
Android, des firmwares, des sites web ainsi que l'activité d'exécution et réseau
enregistrée. Vous pouvez aussi utiliser ces mêmes outils depuis votre terminal.
L'analyse se fait sur votre ordinateur, et les résultats indiquent les preuves
et les limites qui fondent chaque conclusion.

## Installation

Le paquet npm `rebuild-rebrand` n'est pas encore publié : pour l'instant, R&R
s'installe à partir des sources. Avec [Node.js](https://nodejs.org/) et git
installés, compilez-le et ajoutez la commande `rebuild-rebrand` à votre `PATH` :

```bash
git clone https://github.com/BusinessBuilders/rebuild-rebrand.git
cd rebuild-rebrand
npm ci --include=dev
npm run build:cached
npm link
```

Lancez ensuite `rebuild-rebrand setup` depuis un dossier de confiance, en dehors
du projet que vous voulez analyser. Choisissez votre agent, approuvez le plan
d'installation, puis redémarrez votre agent. L'installation sauvegarde d'abord
votre configuration existante. L'analyse native peut utiliser Hopper, Ghidra,
IDA ou Kuna si vous en avez un ; l'installation peut installer Hopper pour vous
après vous l'avoir demandé. Suivez ensuite
[votre première investigation](https://businessbuilders.github.io/rebuild-rebrand/first-investigation/).

[INSTALL.md](../../INSTALL.md) détaille chaque étape, les outils d'analyse facultatifs,
les mises à jour et la désinstallation. Procurez-vous R&R uniquement depuis ce
dépôt.

Vous n'avez jamais utilisé d'agent IA ? Commencez par le
[guide pour débutants](https://businessbuilders.github.io/rebuild-rebrand/guides/new-to-ai-agents/).
Le terme est nouveau pour vous ? Lisez [ce qu'est l'analyse logicielle](https://businessbuilders.github.io/rebuild-rebrand/guides/what-is-software-analysis/).

L'installation fonctionne avec les [agents pris en charge](../getting-started/installation.md#supported-agents) ;
les autres agents compatibles avec les serveurs MCP locaux peuvent utiliser
l'[enregistrement manuel](../getting-started/installation.md#mcp-registry). Le
[guide d'installation](../getting-started/installation.md) explique aussi les
mises à jour et le dépannage.

## Études de cas

Chaque exemple part d'une seule question posée à un agent. Lisez l'étude de cas
pour voir les preuves renvoyées par R&R et la façon dont le résultat a été
vérifié.

### Jeu du dinosaure : changer sa vitesse

<a href="https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/"><img src="../assets/readme/dino.jpg" alt="Le jeu du dinosaure reconstruit, en plein saut, avec un curseur de vitesse, à côté de la réponse de l'agent : la vitesse commence à 6 et augmente de 0,001 à chaque mise à jour, tant qu'elle reste sous 13." width="800" /></a>

Trouvez la règle qui fait accélérer le jeu, puis reconstruisez-le avec un
curseur de vitesse. [Jouer au jeu reconstruit](https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/)

### Notion : suivre une copie de la page jusqu'au presse-papiers

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/"><img src="../assets/readme/notion.jpg" alt="Le trajet de l'action de copie de Notion, de la page au presse-papiers d'Electron en passant par le preload et le processus principal, reliés par le canal notion:clipboard:write." width="800" /></a>

Suivez pas à pas la façon dont l'application de bureau Notion copie du texte et
du HTML, avec le code de chaque étape. [Lire l'étude de cas](https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/)

### Aegis : reconstruire les codes de connexion d'une application Android

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/"><img src="../assets/readme/aegis.jpg" alt="Une démo qui transforme une heure en un bloc de 30 secondes et un code à six chiffres, à côté de la réponse de l'agent : l'application combine le numéro du bloc avec la clé du compte." width="800" /></a>

Découvrez comment l'authentificateur Aegis fabrique ses codes de connexion à six
chiffres, puis reconstruisez le calcul avec une horloge que vous pouvez
déplacer. [Lire l'étude de cas](https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/)

### DX-Ball : retrouver la spatialisation du son d'un jeu

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/"><img src="../assets/readme/dx-ball.jpg" alt="Le calcul de spatialisation du son de DX-Ball, de la fonction à 0x00406400 jusqu'à du code C maintenu et vérifié sur 3 205 cas d'origine." width="800" /></a>

Retrouvez comment la position d'une brique détermine l'endroit où vous entendez
l'impact, et comparez le C reconstruit à l'original sur 3 205 cas.
[Lire l'étude de cas](https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/) ·
[Dépôt de la reconstruction](https://github.com/N0zoM1z0/dx-ball) par N0zoM1z0

### CTF : résoudre un vérificateur de flag

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/"><img src="../assets/readme/ctf.jpg" alt="L'un des masques du vérificateur de flag sélectionnant une seule position, à côté de la réponse de l'agent : 26 masques donnent 26 équations, et leur résolution donne le flag." width="800" /></a>

Trouvez les vérifications du défi masked squares de DownUnderCTF,
transformez-les en équations, puis confirmez le flag avec le programme
d'origine. [Lire l'étude de cas](https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/)

### TH04 : retrouver les anneaux de projectiles d'un jeu DOS

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/"><img src="../assets/readme/th04.jpg" alt="Deux anneaux de 16 projectiles, l'un fixe et l'autre visant le joueur, espacés de 16 unités d'angle." width="800" /></a>

Découvrez comment le jeu PC-98 espace un anneau de projectiles et le dirige vers
le joueur. [Lire l'étude de cas](https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/) ·
[Dépôt de la reconstruction](https://github.com/N0zoM1z0/th04) par N0zoM1z0

[Voir toutes les études de cas](https://businessbuilders.github.io/rebuild-rebrand/showcase/)

Vous avez utilisé R&R sur un sujet intéressant ? Partagez-le dans une
[issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues) ou une
[pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls) en indiquant la cible,
votre question et ce que vous avez trouvé.

## Comment fonctionne R&R

1. **Vous posez une question** à votre agent sur une application, un jeu ou un
   site web présent sur votre ordinateur.
2. **R&R regarde à l'intérieur** pour votre agent, avec des outils comme Hopper,
   Ghidra ou IDA, et trouve le code derrière la fonctionnalité.
3. **Votre agent lit les preuves** : le code, les endroits où il est utilisé et
   ce qui reste inconnu. Il peut poser d'autres questions à R&R.
4. **Votre agent utilise ce qu'il a appris** pour expliquer la fonctionnalité,
   ou pour créer et tester une version pour votre projet.

Les agents se connectent à R&R via MCP, et l'outil en ligne de commande suit les
mêmes étapes.

<a id="current-status"></a>

## Ce que vous pouvez analyser

R&R couvre les binaires natifs, les applications JavaScript et Electron, les
sites web, les assemblys .NET, les applications Android, les firmwares, ainsi
que l'activité d'exécution et réseau enregistrée. Consultez les
[cibles prises en charge et prérequis](../reference/supported-targets.md) et les
[guides](https://businessbuilders.github.io/rebuild-rebrand/guides/).

<a id="choosing-a-deep-analysis-provider"></a>

Pour la décompilation native, choisissez un moteur compatible avec le format de
votre cible et votre système d'exploitation. Consultez
[choisir un moteur d'analyse approfondie](../reference/supported-targets.md#choosing-a-deep-analysis-provider).
Vous utilisez déjà Ghidra ou IDA ? Consultez [utiliser Ghidra ou IDA avec un agent IA](https://businessbuilders.github.io/rebuild-rebrand/guides/ghidra-ida-ai-agent/).

## Également inclus

- **Un outil en ligne de commande.** Lancez la même analyse depuis votre
  terminal, par exemple
  `rebuild-rebrand analyze-javascript-application /path/to/app --json`.
  Consultez le [guide CLI et Evidence](../getting-started/cli.md).
- **Des environnements d'entraînement pour agents.** Créez une copie locale
  d'une session web enregistrée ou d'une application de bureau Linux pour qu'un
  agent puisse s'exercer à une tâche et vérifier son résultat. Consultez
  [Créer des environnements RL avec R&R](../agent-environments-quickstart.md).

## Questions

Vous vous demandez si vous avez besoin de Hopper, si votre application est
envoyée quelque part, ou quoi faire en cas de problème ? La
[FAQ](https://businessbuilders.github.io/rebuild-rebrand/faq/) a les réponses.
Pour tout le reste, ouvrez une
[issue GitHub](https://github.com/BusinessBuilders/rebuild-rebrand/issues).

## Documentation

Commencez par les [guides pas à pas](https://businessbuilders.github.io/rebuild-rebrand/guides/) du site web.
Pour les options exactes, les prérequis et les contrats de résultats :

- [Installation et configuration](../getting-started/installation.md) : enregistrement des agents, configuration des fournisseurs, mises à jour et désinstallation.
- [Vérification et dépannage](../getting-started/installation.md#check-readiness-for-your-task) : diagnostiquer un agent ou un moteur d'analyse donné.
- [CLI et Evidence](../getting-started/cli.md) : commandes, choix du fournisseur, snapshots, import/export et codes de sortie.
- [Contrats MCP](../reference/mcp-contracts.md) et [prompts pour agents](../getting-started/mcp-prompts.md) : résultats des outils, sessions et investigations guidées.
- [Catalogue des outils](../reference/mcp-contracts.md#generated-catalog) : inventaire généré des outils, fournisseurs et commandes CLI.

Signalez les vulnérabilités via [SECURITY.md](../../SECURITY.md).

## Basé sur REA

Rebuild & Rebrand est une distribution indépendante construite à partir de
[REA](https://github.com/morluto/rea), l'outil open source d'analyse logicielle
créé par [morluto](https://github.com/morluto) et publié sous licence MIT. Elle
est construite à partir du commit REA `a8cfec48ca3761c1a8f73f336d2f784d07032c6e`
(version 7.1.0).

Rebuild & Rebrand est maintenu par
[Business Builders](https://github.com/BusinessBuilders). Il n'est ni affilié au
projet REA ni approuvé par celui-ci.

- [UPSTREAM.md](../../UPSTREAM.md) : le projet d'origine, le commit de base exact et la façon d'intégrer les modifications ultérieures de REA.
- [REBRANDING.md](../../REBRANDING.md) : ce qui a changé par rapport à REA, ce qui est resté identique pour la compatibilité et comment renommer à nouveau le produit.

## Contribuer

Votre aide sur R&R est la bienvenue ! [Ouvrez une issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues)
pour signaler un bug ou proposer une fonctionnalité, ou
[envoyez une pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls) pour améliorer
le code ou la documentation. Consultez [CONTRIBUTING.md](../../CONTRIBUTING.md)
pour l'environnement de développement et les vérifications, et le
[guide des tests](../development/testing.md) pour les procédures de
vérification.

R&R existe grâce à toutes les personnes qui ont construit, testé et amélioré REA.

<a href="https://businessbuilders.github.io/rebuild-rebrand/contributors/">
  <img src="../../website/public/contributors/avatars.png" alt="Personnes ayant contribué à REA" />
</a>

## Avertissement

Consultez [DISCLAIMER.md](../../DISCLAIMER.md) pour les consignes d'utilisation
responsable.

La position du projet sur l'utilisation illégale ou non autorisée couvre toutes
les versions, tous les canaux de distribution et toutes les plateformes de R&R ;
chaque copie conserve les licences qui s'y appliquent.

R&R est destiné à la recherche, à l'éducation, à l'interopérabilité, à la
préservation logicielle et à l'analyse de logiciels que vous possédez ou êtes
autorisé à examiner, dans le respect de la loi.

## Licence

[MIT](../../LICENSE)

Le code écrit pour R&R est distribué sous licence MIT. Les éléments tiers
conservent leurs propres licences et mentions de droits d'auteur ; consultez les
[mentions relatives aux tiers](../../THIRD_PARTY_NOTICES.md) pour l'inventaire
des dépendances, les textes de licence conservés et les conditions des outils
externes.

**Vous devez obtenir légalement les outils commerciaux et être autorisé à les
utiliser**, notamment IDA Pro / les décompilateurs Hex-Rays, Hopper et JEB,
conformément à leurs licences. R&R n'accorde aucune licence, clé ni droit
d'activation pour ces outils. Les versions d'essai et de démonstration restent
soumises aux conditions de leurs éditeurs, y compris les restrictions portant
sur les utilisateurs, les fonctionnalités, l'automatisation et le partage des
résultats. Les copies piratées, les clés volées, le partage non autorisé de clés
et le contournement des restrictions de licence ne sont pas autorisés. Ces
consignes ne modifient ni la licence MIT ni les licences tierces.
