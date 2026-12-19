<div align="center">

<img src="../assets/rebuild-rebrand-logo.png" alt="Rebuild & Rebrand ka logo: naam ke upar R&R monogram" width="200">

# Rebuild & Rebrand

**Understand. Reimagine. Rebuild.**

Koi feature pasand aaya? Samjhein ke woh kaise kaam karta hai, binary level tak.<br />
Apne coding agent se kisi app, game ya website ke baare mein poochein. R&R use andar dekhne,<br />
feature kaise kaam karta hai samjhane, saboot dikhane aur aap ke project ke liye us ka ek version banane deta hai.

[![MIT license](https://img.shields.io/badge/license-MIT-4F8CFF?style=flat-square)](../../LICENSE)

<sub>[English](../../README.md) · [简体中文](README_zh.md) · [繁體中文](README_zh-TW.md) · [日本語](README_ja.md) · [한국어](README_ko.md) · [Türkçe](README_tr.md) · [Русский](README_ru.md) · [Tiếng Việt](README_vi.md) · [ไทย](README_th.md) · [Deutsch](README_de.md) · [Español](README_es.md) · [Français](README_fr.md) · [Українська](README_uk.md) · [Polski](README_pl.md) · [Português (Brasil)](README_pt-BR.md) · [العربية](README_ar.md) · [فارسی](README_fa.md) · [Bahasa Indonesia](README_id.md) · [Italiano](README_it.md) · [Ελληνικά](README_el.md) · [മലയാളം](README_ml.md) · **Roman Urdu** · [Română](README_ro.md) · [Български](README_bg.md) · [हिन्दी](README_hi.md) · [Nederlands](README_nl.md) · [বাংলা](README_bn.md)</sub>

<a href="../../INSTALL.md"><img alt="Shuru karein" src="https://img.shields.io/badge/Get%20started-4F8CFF?style=for-the-badge" height="40"></a> <a href="https://github.com/BusinessBuilders/rebuild-rebrand"><img alt="GitHub par dekhein" src="https://img.shields.io/badge/View%20on%20GitHub-23262D?style=for-the-badge&logo=github&logoColor=white" height="40"></a>

<br />

<img src="../assets/readme/hero.jpg" alt="Aap ka coding agent R&R se poochta hai ke /usr/bin/true kya karta hai. R&R use Hopper mein kholta hai, 0x100000368 par entry point dhoondta hai aur do instructions dikhata hai: mov w0, #0x0 aur ret. Program kaamyabi report kar ke band ho jata hai." width="1000" />

<sub>R&R ek agent ke liye Hopper mein asli program khol raha hai. Jawab un instructions ke saath aata hai jin par woh mabni hai.</sub>

</div>

## R&R kya karta hai

Kisi app mein koi feature dekha jo aap apne product mein chahte hain? Apne
agent se kahein ke R&R ke saath us ki investigation kare. Woh app ko us ke
source code ke baghair inspect kar sakta hai, samjha sakta hai ke feature kaise
kaam karta hai, saboot dikha sakta hai aur aap ke project ke liye us ka ek
version bana sakta hai.

R&R aap ke agent ko native binaries, JavaScript aur Electron apps, .NET
assemblies, Android apps, firmware, websites, aur record ki gayi runtime aur
network activity ko inspect karne wale tools se jorta hai. Yehi tools aap apne
terminal se bhi istemal kar sakte hain. Analysis aap ke computer par chalta hai,
aur natijon mein har nateeje ke peeche ka saboot aur hadein shamil hoti hain.

## Install

`rebuild-rebrand` npm package abhi publish nahi hua, is liye R&R aaj kal source
se install hota hai. Agar [Node.js](https://nodejs.org/) aur git install hain, to
ise build karein aur `rebuild-rebrand` command ko apne `PATH` mein daalein:

```bash
git clone https://github.com/BusinessBuilders/rebuild-rebrand.git
cd rebuild-rebrand
npm ci --include=dev
npm run build:cached
npm link
```

Phir jis project ka analysis karna hai us se bahar kisi bharosemand folder se
`rebuild-rebrand setup` chalayein. Apna agent chunein, setup plan approve
karein, phir agent restart karein. Setup pehle aap ki maujooda configuration ka
backup leta hai. Native analysis Hopper, Ghidra, IDA ya Kuna istemal kar sakta
hai agar in mein se koi aap ke paas ho; setup poochne ke baad aap ke liye Hopper
install kar sakta hai. Phir
[apni pehli investigation](https://businessbuilders.github.io/rebuild-rebrand/first-investigation/) par jayein.

[INSTALL.md](../../INSTALL.md) har qadam, optional analysis tools, updates aur
removal ko cover karta hai. R&R sirf isi repository se lein.

Kabhi AI agent istemal nahi kiya?
[Beginner's guide](https://businessbuilders.github.io/rebuild-rebrand/guides/new-to-ai-agents/) se shuru karein.
Yeh istilah naya hai? Parhein ke [software analysis kya hai](https://businessbuilders.github.io/rebuild-rebrand/guides/what-is-software-analysis/).

Setup [supported agents](../getting-started/installation.md#supported-agents) ke saath kaam karta hai;
local MCP servers support karne wale doosre agents
[manual registration](../getting-started/installation.md#mcp-registry) istemal kar sakte hain.
[Installation guide](../getting-started/installation.md) updates aur
troubleshooting bhi cover karti hai.

## Misaalein

Har misaal agent se ek sawal se shuru hoti hai. Case study parhein aur dekhein
ke R&R ne kya saboot diya aur natije ko kaise check kiya gaya.

### Dinosaur game: is ki daurne ki raftaar badlein

<a href="https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/"><img src="../assets/readme/dino.jpg" alt="Dobara banayi gayi dinosaur game jump ke beech mein, speed slider ke saath, agent ke jawab ke paas: speed 6 se shuru hoti hai aur 13 se kam rehne tak har update par 0.001 barhti hai." width="800" /></a>

Woh rule dhoondein jo game ko tez karta hai, phir use speed slider ke saath
dobara banayein. [Dobara banayi gayi game khelein](https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/)

### Notion: page se clipboard tak ek copy ko follow karein

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/"><img src="../assets/readme/notion.jpg" alt="Notion ke copy action ka raasta, page se preload aur main process ke zariye Electron ke clipboard tak, notion:clipboard:write channel se jura hua." width="800" /></a>

Qadam ba qadam dekhein ke Notion ki desktop app text aur HTML kaise copy karti
hai, har qadam ke code ke saath. [Case study parhein](https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/)

### Aegis: Android app ke login codes dobara banayein

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/"><img src="../assets/readme/aegis.jpg" alt="Ek demo jo ghari ke waqt ko 30 second ke block aur chhe digit ke code mein badalta hai, agent ke jawab ke paas: app block number ko account key ke saath milati hai." width="800" /></a>

Dhoondein ke Aegis authenticator apne chhe digit ke login codes kaise banata
hai, phir is hisaab ko aisi ghari ke saath dobara banayein jise aap aage peeche
kar sakein. [Case study parhein](https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/)

### DX-Ball: game ki sound panning recover karein

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/"><img src="../assets/readme/dx-ball.jpg" alt="DX-Ball ka sound-pan hisaab, 0x00406400 wale function se le kar maintained C code tak, jo 3,205 original cases ke khilaf check kiya gaya." width="800" /></a>

Recover karein ke brick ki position kaise tay karti hai ke takkar ki awaaz kis
taraf se sunai de, aur dobara banaye gaye C code ko 3,205 cases mein original se
check karein.
[Case study parhein](https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/) ·
[Reconstruction repository](https://github.com/N0zoM1z0/dx-ball), N0zoM1z0 ki

### CTF: flag checker hal karein

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/"><img src="../assets/readme/ctf.jpg" alt="Flag checker ka ek mask ek hi position chunta hai, agent ke jawab ke paas: 26 masks 26 equations dete hain, aur unhein hal karne se flag milta hai." width="800" /></a>

DownUnderCTF ke masked squares challenge ke checks dhoondein, unhein equations
mein badlein, aur original program se flag ki tasdeeq karein.
[Case study parhein](https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/)

### TH04: DOS game ke bullet rings recover karein

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/"><img src="../assets/readme/th04.jpg" alt="16 goliyon wale do rings, ek fixed aur ek player par nishana liye hue, jin ki goliyon ke darmiyan 16 angle units ka faasla hai." width="800" /></a>

Dhoondein ke PC-98 game goliyon ke ring ko kaise phailati hai aur use player
par kaise nishana lagwati hai. [Case study parhein](https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/) ·
[Reconstruction repository](https://github.com/N0zoM1z0/th04), N0zoM1z0 ki

[Tamam case studies dekhein](https://businessbuilders.github.io/rebuild-rebrand/showcase/)

Kisi dilchasp cheez par R&R istemal kiya? Target, apna sawal aur jo mila, woh
ek [issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues) ya
[pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls) mein share karein.

## R&R kaise kaam karta hai

1. **Aap poochte hain**: apne agent se apne computer par kisi app, game ya
   website ke baare mein.
2. **R&R andar dekhta hai**: aap ke agent ke liye, Hopper, Ghidra ya IDA jaise
   tools ke saath, aur feature ke peeche ka code dhoondta hai.
3. **Aap ka agent saboot parhta hai**: code, woh kahan istemal hota hai, aur
   abhi kya maloom nahi. Woh R&R se mazeed sawal pooch sakta hai.
4. **Aap ka agent jo seekha use istemal karta hai**: feature samjhane ke liye,
   ya aap ke project ke liye us ka version bana kar test karne ke liye.

Agents MCP ke zariye R&R se connect hote hain, aur command-line tool yehi qadam
chalata hai.

<a id="current-status"></a>

## Aap kya analyze kar sakte hain

R&R native binaries, JavaScript aur Electron apps, websites, .NET assemblies,
Android apps, firmware, aur record ki gayi runtime aur network activity ko cover
karta hai. Dekhein
[supported targets aur requirements](../reference/supported-targets.md)
aur [guides](https://businessbuilders.github.io/rebuild-rebrand/guides/).

<a id="choosing-a-deep-analysis-provider"></a>

Native decompilation ke liye aisa provider chunein jo aap ke target ke format
aur host OS ko support karta ho. Dekhein [deep analysis provider chunna](../reference/supported-targets.md#choosing-a-deep-analysis-provider).
Pehle se Ghidra ya IDA istemal karte hain? Dekhein [Ghidra ya IDA ko AI agent ke saath istemal karna](https://businessbuilders.github.io/rebuild-rebrand/guides/ghidra-ida-ai-agent/).

## Saath mein aur kya hai

- **Ek command-line tool.** Wohi analysis apne terminal se chalayein, misaal ke
  taur par `rebuild-rebrand analyze-javascript-application /path/to/app --json`.
  Dekhein [CLI aur Evidence guide](../getting-started/cli.md).
- **Agents ke liye practice environments.** Record kiye gaye web session ya
  Linux desktop app ki local copy banayein taake agent kisi kaam ki practice kar
  sake aur apna natija check kar sake. Dekhein
  [R&R ke saath RL environments banayein](../agent-environments-quickstart.md).

## Sawalaat

Soch rahe hain ke kya aap ko Hopper chahiye, kya aap ki app kahin upload hoti
hai, ya kuch toot jaye to kya karein? [FAQ](https://businessbuilders.github.io/rebuild-rebrand/faq/)
mein jawab hain. Kisi aur baat ke liye ek
[GitHub issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues) kholein.

## Documentation

Website ki [amli guides](https://businessbuilders.github.io/rebuild-rebrand/guides/) se shuru karein.
Durust options, prerequisites aur result contracts ke liye:

- [Installation aur setup](../getting-started/installation.md): agent registration, provider configuration, updates aur uninstall.
- [Readiness aur troubleshooting](../getting-started/installation.md#check-readiness-for-your-task): ek agent ya analysis engine ki tashkhees.
- [CLI aur Evidence](../getting-started/cli.md): commands, provider ka intikhab, snapshots, import/export aur exit statuses.
- [MCP contracts](../reference/mcp-contracts.md) aur [agent prompts](../getting-started/mcp-prompts.md): tool results, sessions aur guided investigations.
- [Tool catalog](../reference/mcp-contracts.md#generated-catalog): tools, providers aur CLI commands ki khud-kaar banayi gayi fehrist.

Vulnerabilities ki report [SECURITY.md](../../SECURITY.md) ke zariye karein.

## REA par mabni

Rebuild & Rebrand ek azad distribution hai jo [REA](https://github.com/morluto/rea)
se bani hai, jo [morluto](https://github.com/morluto) ka open-source software-analysis
tool hai aur MIT license ke tehat jaari hua. Yeh REA ke commit
`a8cfec48ca3761c1a8f73f336d2f784d07032c6e` (version 7.1.0) se bani hai.

Rebuild & Rebrand ko [Business Builders](https://github.com/BusinessBuilders)
maintain karta hai. Is ka REA project se koi talluq nahi aur na hi REA project
ne is ki taeed ki hai.

- [UPSTREAM.md](../../UPSTREAM.md): asal project, bunyadi commit ki durust pehchan, aur REA ki baad ki tabdeeliyan merge karne ka tareeqa.
- [REBRANDING.md](../../REBRANDING.md): REA se kya badla, compatibility ke liye kya waisa hi rakha gaya, aur product ka naam dobara badalne ka tareeqa.

## Contribute karein

R&R mein aap ki madad ka khair maqdam hai! Bug report karne ya feature tajweez
karne ke liye [issue kholein](https://github.com/BusinessBuilders/rebuild-rebrand/issues), ya code ya docs
behtar karne ke liye [pull request bhejein](https://github.com/BusinessBuilders/rebuild-rebrand/pulls).
Development setup aur checks ke liye [CONTRIBUTING.md](../../CONTRIBUTING.md)
aur verification lanes ke liye [testing guide](../development/testing.md)
dekhein.

R&R un sab ki wajah se maujood hai jinhon ne REA banaya, test kiya aur behtar kiya.

<a href="https://businessbuilders.github.io/rebuild-rebrand/contributors/">
  <img src="../../website/public/contributors/avatars.png" alt="REA ke contributors" />
</a>

## Disclaimer

Zimmedarana istemal ki rehnumai ke liye [DISCLAIMER.md](../../DISCLAIMER.md) dekhein.

Ghair qanooni ya ghair mujaz istemal par project ka mauqif R&R ke tamam versions,
distribution channels aur platforms par laagu hota hai; har copy apne laagu
licenses barqarar rakhti hai.

R&R qanooni research, taleem, interoperability, software ke tahaffuz, aur us
software ke analysis ke liye hai jis ke aap maalik hain ya jise jaanchne ki aap ko
ijazat hai.

## License

[MIT](../../LICENSE)

R&R ke liye likha gaya code MIT ke tehat licensed hai. Third-party material apne
licenses aur copyright notices barqarar rakhta hai; dependency inventory,
mehfooz license texts aur external tools ki sharait ke liye
[Third-party notices](../../THIRD_PARTY_NOTICES.md) dekhein.

**Aap ke liye zaroori hai ke commercial tools qanooni tareeqe se hasil karein aur
unhein istemal karne ke mujaz hon**, jin mein IDA Pro / Hex-Rays decompilers,
Hopper aur JEB shamil hain, un ke laagu licenses ke mutabiq. R&R kisi tool ka
license, key ya activation ka haq nahi deta. Trials aur demos vendor ki sharait
ke paband rehte hain, jin mein user, feature, automation aur output sharing ki
pabandiyan shamil hain. Cracked copies, chori ki gayi keys, ghair mujaz key
sharing aur license pabandiyon ko bypass karna mujaz nahi. Yeh rehnumai MIT ya
third-party licenses mein koi tabdeeli nahi karti.
