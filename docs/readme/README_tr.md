<div align="center">

<img src="../assets/rebuild-rebrand-logo.png" alt="Rebuild & Rebrand logosu: adın üzerinde R&R monogramı" width="200">

# Rebuild & Rebrand

**Understand. Reimagine. Rebuild.**

Beğendiğiniz bir özellik mi gördünüz? Nasıl çalıştığını ikili kod düzeyine kadar anlayın.<br />
Kodlama ajanınıza bir uygulama, oyun veya web sitesi hakkında soru sorun. R&R, ajanın içine bakmasını,<br />
özelliğin nasıl çalıştığını açıklamasını, kanıtı göstermesini ve projeniz için bir sürümünü oluşturmasını sağlar.

[![MIT lisansı](https://img.shields.io/badge/license-MIT-4F8CFF?style=flat-square)](../../LICENSE)

<sub>[English](../../README.md) · [简体中文](README_zh.md) · [繁體中文](README_zh-TW.md) · [日本語](README_ja.md) · [한국어](README_ko.md) · **Türkçe** · [Русский](README_ru.md) · [Tiếng Việt](README_vi.md) · [ไทย](README_th.md) · [Deutsch](README_de.md) · [Español](README_es.md) · [Français](README_fr.md) · [Українська](README_uk.md) · [Polski](README_pl.md) · [Português (Brasil)](README_pt-BR.md) · [العربية](README_ar.md) · [فارسی](README_fa.md) · [Bahasa Indonesia](README_id.md) · [Italiano](README_it.md) · [Ελληνικά](README_el.md) · [മലയാളം](README_ml.md) · [Roman Urdu](README_ur-Latn.md) · [Română](README_ro.md) · [Български](README_bg.md) · [हिन्दी](README_hi.md) · [Nederlands](README_nl.md) · [বাংলা](README_bn.md)</sub>

<a href="../../INSTALL.md"><img alt="Başlayın" src="https://img.shields.io/badge/Get%20started-4F8CFF?style=for-the-badge" height="40"></a> <a href="https://github.com/BusinessBuilders/rebuild-rebrand"><img alt="GitHub’da görüntüleyin" src="https://img.shields.io/badge/View%20on%20GitHub-23262D?style=for-the-badge&logo=github&logoColor=white" height="40"></a>

<br />

<img src="../assets/readme/hero.jpg" alt="Kodlama ajanınız R&R’a /usr/bin/true programının ne yaptığını soruyor. R&R programı Hopper’da açıyor, 0x100000368 adresindeki giriş noktasını buluyor ve iki komutu gösteriyor: mov w0, #0x0 ve ret. Program başarı bildirip çıkıyor." width="1000" />

<sub>R&R, bir ajan için gerçek bir programı Hopper’da açıyor. Yanıt, arkasındaki komutlarla birlikte geliyor.</sub>

</div>

## R&R ne yapar

Bir uygulamada kendi ürününüzde de olmasını istediğiniz bir özellik mi gördünüz?
Ajanınızdan onu R&R ile incelemesini isteyin. Ajan, uygulamayı kaynak kodu
olmadan inceleyebilir, özelliğin nasıl çalıştığını açıklayabilir, kanıtı
gösterebilir ve projeniz için bir sürümünü oluşturabilir.

R&R, ajanınızı yerel ikili dosyaları, JavaScript ve Electron uygulamalarını,
.NET derlemelerini, Android uygulamalarını, aygıt yazılımlarını, web
sitelerini ve kaydedilmiş çalışma zamanı ile ağ etkinliğini incelemeye yarayan
araçlara bağlar. Aynı araçları terminalden de kullanabilirsiniz. Analiz kendi
bilgisayarınızda çalışır; sonuçlar her vargının dayandığı kanıtı ve sınırları
içerir.

## Kurulum

`rebuild-rebrand` npm paketi henüz yayımlanmadığı için R&R bugün kaynaktan
kurulur. [Node.js](https://nodejs.org/) ve git kuruluysa onu derleyin ve
`rebuild-rebrand` komutunu `PATH` içine ekleyin:

```bash
git clone https://github.com/BusinessBuilders/rebuild-rebrand.git
cd rebuild-rebrand
npm ci --include=dev
npm run build:cached
npm link
```

Ardından analiz etmeyi planladığınız projenin dışındaki güvenilir bir klasörde
`rebuild-rebrand setup` komutunu çalıştırın. Ajanınızı seçin, kurulum planını
onaylayın, sonra ajanınızı yeniden başlatın. Kurulum önce mevcut
yapılandırmanızı yedekler. Yerel analiz, elinizde varsa Hopper, Ghidra, IDA
veya Kuna kullanabilir; kurulum size sorduktan sonra Hopper’ı sizin için
kurabilir. Sonra
[ilk incelemenize](https://businessbuilders.github.io/rebuild-rebrand/first-investigation/) geçin.

[INSTALL.md](../../INSTALL.md) her adımı, isteğe bağlı analiz araçlarını,
güncellemeyi ve kaldırmayı anlatır. R&R’ı yalnızca bu depodan edinin.

Hiç yapay zekâ ajanı kullanmadınız mı? İşe
[yeni başlayanlar rehberiyle](https://businessbuilders.github.io/rebuild-rebrand/guides/new-to-ai-agents/) başlayın.
Terim size yeni mi? [Yazılım analizinin ne olduğunu](https://businessbuilders.github.io/rebuild-rebrand/guides/what-is-software-analysis/) okuyun.

Kurulum [desteklenen ajanlarla](../getting-started/installation.md#supported-agents) çalışır;
yerel MCP sunucularını destekleyen diğer ajanlar
[elle kaydı](../getting-started/installation.md#mcp-registry) kullanabilir.
[Kurulum kılavuzu](../getting-started/installation.md) güncellemeleri ve sorun
gidermeyi de kapsar.

## Örnekler

Her örnek bir ajana sorulan tek bir soruyla başlar. R&R’ın döndürdüğü kanıtı ve
sonucun nasıl kontrol edildiğini görmek için vaka çalışmasını okuyun.

### Dinozor oyunu: koşma hızını değiştirin

<a href="https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/"><img src="../assets/readme/dino.jpg" alt="Yeniden kurulan dinozor oyunu zıplama anında, bir hız kaydırıcısıyla; yanında ajanın yanıtı: hız 6’dan başlar ve 13’ün altındayken her güncellemede 0,001 artar." width="800" /></a>

Oyunu hızlandıran kuralı bulun, sonra oyunu bir hız kaydırıcısıyla yeniden
kurun. [Yeniden kurulan oyunu oynayın](https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/)

### Notion: bir kopyalamayı sayfadan panoya kadar izleyin

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/"><img src="../assets/readme/notion.jpg" alt="Notion’ın kopyalama işleminin yolu: sayfadan preload ve ana süreç üzerinden Electron panosuna, notion:clipboard:write kanalıyla bağlanmış." width="800" /></a>

Notion masaüstü uygulamasının metni ve HTML’yi nasıl kopyaladığını, her adımdaki
kodla birlikte adım adım izleyin. [Vaka çalışmasını okuyun](https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/)

### Aegis: bir Android uygulamasının giriş kodlarını yeniden kurun

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/"><img src="../assets/readme/aegis.jpg" alt="Bir saat değerini 30 saniyelik bir bloğa ve altı haneli bir koda çeviren demo; yanında ajanın yanıtı: uygulama blok numarasını hesap anahtarıyla karıştırır." width="800" /></a>

Aegis kimlik doğrulayıcısının altı haneli giriş kodlarını nasıl ürettiğini
bulun, sonra hesaplamayı ileri geri alabileceğiniz bir saatle yeniden kurun. [Vaka çalışmasını okuyun](https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/)

### DX-Ball: bir oyunun ses dağılımını çıkarın

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/"><img src="../assets/readme/dx-ball.jpg" alt="DX-Ball ses dağılımı hesabı: 0x00406400 adresindeki işlevden, 3.205 özgün duruma karşı kontrol edilmiş bakımı yapılan C koduna." width="800" /></a>

Bir tuğlanın konumunun, çarpma sesini nereden duyacağınızı nasıl belirlediğini
çıkarın ve yeniden kurulan C kodunu 3.205 durumda özgün oyunla karşılaştırın.
[Vaka çalışmasını okuyun](https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/) ·
[Yeniden kurulum deposu](https://github.com/N0zoM1z0/dx-ball), N0zoM1z0

### CTF: bir bayrak denetleyicisini çözün

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/"><img src="../assets/readme/ctf.jpg" alt="Bayrak denetleyicisinin maskelerinden biri tek bir konumu seçiyor; yanında ajanın yanıtı: 26 maske 26 denklem verir, bunları çözmek bayrağı verir." width="800" /></a>

DownUnderCTF’in masked squares görevindeki kontrolleri bulun, bunları
denklemlere dönüştürün ve bayrağı özgün programla doğrulayın.
[Vaka çalışmasını okuyun](https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/)

### TH04: bir DOS oyununun mermi halkalarını çıkarın

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/"><img src="../assets/readme/th04.jpg" alt="16’şar mermilik iki halka: biri sabit, diğeri oyuncuya nişan almış; mermiler arasında 16 açı birimi var." width="800" /></a>

PC-98 oyununun bir mermi halkasını nasıl aralıkladığını ve oyuncuya nasıl
nişan aldırdığını bulun. [Vaka çalışmasını okuyun](https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/) ·
[Yeniden kurulum deposu](https://github.com/N0zoM1z0/th04), N0zoM1z0

[Tüm vaka çalışmalarını görün](https://businessbuilders.github.io/rebuild-rebrand/showcase/)

R&R’ı ilginç bir şeyde mi kullandınız? Hedefi, sorunuzu ve bulduklarınızı bir
[issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues) ya da
[pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls) ile paylaşın.

## R&R nasıl çalışır

1. **Siz sorarsınız:** ajanınıza bilgisayarınızdaki bir uygulama, oyun veya web
   sitesi hakkında soru sorarsınız.
2. **R&R içine bakar:** ajanınız için Hopper, Ghidra veya IDA gibi araçları
   kullanır ve özelliğin arkasındaki kodu bulur.
3. **Ajanınız kanıtı okur:** kodu, nerede kullanıldığını ve hâlâ neyin
   bilinmediğini. R&R’a ek sorular sorabilir.
4. **Ajanınız öğrendiklerini kullanır:** özelliği açıklar ya da projeniz için
   bir sürümünü oluşturup test eder.

Ajanlar R&R’a MCP üzerinden bağlanır; komut satırı aracı da aynı adımları
çalıştırır.

<a id="current-status"></a>

## Neleri analiz edebilirsiniz

R&R yerel ikili dosyaları, JavaScript ve Electron uygulamalarını, web
sitelerini, .NET derlemelerini, Android uygulamalarını, aygıt yazılımlarını ve
kaydedilmiş çalışma zamanı ile ağ etkinliğini kapsar. Bkz.
[desteklenen hedefler ve gereksinimler](../reference/supported-targets.md)
ve [rehberler](https://businessbuilders.github.io/rebuild-rebrand/guides/).

<a id="choosing-a-deep-analysis-provider"></a>

Yerel kaynak koda çevirme (decompilation) için hedef biçiminizi ve ana
bilgisayarınızın işletim sistemini destekleyen bir sağlayıcı seçin. Bkz.
[derin analiz sağlayıcısı seçme](../reference/supported-targets.md#choosing-a-deep-analysis-provider).
Zaten Ghidra veya IDA mı kullanıyorsunuz? Bkz. [Ghidra veya IDA’yı bir yapay zekâ ajanıyla kullanma](https://businessbuilders.github.io/rebuild-rebrand/guides/ghidra-ida-ai-agent/).

## Kutudan başka neler çıkıyor

- **Bir komut satırı aracı.** Aynı analizi terminalinizden çalıştırın, örneğin
  `rebuild-rebrand analyze-javascript-application /path/to/app --json`.
  Bkz. [CLI ve Evidence rehberi](../getting-started/cli.md).
- **Ajanlar için alıştırma ortamları.** Kaydedilmiş bir web oturumunun veya bir
  Linux masaüstü uygulamasının yerel bir kopyasını oluşturun; böylece bir ajan
  bir görev üzerinde alıştırma yapıp sonucunu kontrol edebilir. Bkz.
  [R&R ile RL ortamları oluşturma](../agent-environments-quickstart.md).

## Sorular

Hopper’a ihtiyacınız olup olmadığını, uygulamanızın bir yere yüklenip
yüklenmediğini ya da bir şey bozulduğunda ne yapacağınızı mı merak ediyorsunuz?
Yanıtlar [SSS](https://businessbuilders.github.io/rebuild-rebrand/faq/) sayfasında.
Diğer her şey için bir
[GitHub issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues) açın.

## Belgeler

Web sitesindeki [uygulamalı rehberlerle](https://businessbuilders.github.io/rebuild-rebrand/guides/) başlayın.
Kesin seçenekler, ön koşullar ve sonuç sözleşmeleri için:

- [Kurulum ve yapılandırma](../getting-started/installation.md): ajan kaydı, sağlayıcı yapılandırması, güncelleme ve kaldırma.
- [Hazırlık ve sorun giderme](../getting-started/installation.md#check-readiness-for-your-task): tek bir ajanı veya analiz motorunu tanılayın.
- [CLI ve Evidence](../getting-started/cli.md): komutlar, sağlayıcı seçimi, anlık görüntüler, içe/dışa aktarma ve çıkış durumları.
- [MCP sözleşmeleri](../reference/mcp-contracts.md) ve [ajan istemleri](../getting-started/mcp-prompts.md): araç sonuçları, oturumlar ve rehberli incelemeler.
- [Araç kataloğu](../reference/mcp-contracts.md#generated-catalog): araçların, sağlayıcıların ve CLI komutlarının otomatik oluşturulan listesi.

Güvenlik açıklarını [SECURITY.md](../../SECURITY.md) üzerinden bildirin.

## REA temelinde

Rebuild & Rebrand, [morluto](https://github.com/morluto) tarafından geliştirilen,
MIT lisansıyla yayımlanan açık kaynak yazılım analizi aracı
[REA](https://github.com/morluto/rea) temel alınarak oluşturulmuş bağımsız bir
dağıtımdır. REA’nın `a8cfec48ca3761c1a8f73f336d2f784d07032c6e` commit’inden
(sürüm 7.1.0) oluşturulmuştur.

Rebuild & Rebrand’in bakımını
[Business Builders](https://github.com/BusinessBuilders) yapar. REA projesiyle
bağlantılı değildir ve REA projesi tarafından onaylanmamıştır.

- [UPSTREAM.md](../../UPSTREAM.md): asıl proje, temel alınan commit ve REA’daki sonraki değişikliklerin nasıl birleştirileceği.
- [REBRANDING.md](../../REBRANDING.md): REA’ya göre nelerin değiştiği, uyumluluk için nelerin aynı kaldığı ve ürünün yeniden nasıl adlandırılacağı.

## Katkıda bulunma

R&R için yardımınızı çok isteriz! Bir hata bildirmek veya özellik önermek için
[bir issue açın](https://github.com/BusinessBuilders/rebuild-rebrand/issues), kodu veya belgeleri
iyileştirmek için [bir pull request gönderin](https://github.com/BusinessBuilders/rebuild-rebrand/pulls).
Geliştirme ortamı ve kontroller için [CONTRIBUTING.md](../../CONTRIBUTING.md)
dosyasına, doğrulama aşamaları için [test rehberine](../development/testing.md)
bakın.

R&R, REA’yı oluşturan, test eden ve iyileştiren herkes sayesinde var.

<a href="https://businessbuilders.github.io/rebuild-rebrand/contributors/">
  <img src="../../website/public/contributors/avatars.png" alt="REA’ya katkıda bulunanlar" />
</a>

## Sorumluluk reddi

Sorumlu kullanım rehberliği için [DISCLAIMER.md](../../DISCLAIMER.md) dosyasına bakın.

Projenin yasa dışı veya yetkisiz kullanıma ilişkin tutumu tüm R&R sürümlerini,
dağıtım kanallarını ve platformlarını kapsar; her kopya kendisine uygulanan
lisansları korur.

R&R; yasal araştırma, eğitim, birlikte çalışabilirlik, yazılımın korunması ve
sahip olduğunuz ya da incelemeye yetkili olduğunuz yazılımların analizi
içindir.

## Lisans

[MIT](../../LICENSE)

R&R için yazılmış kod MIT lisansıyla lisanslanmıştır. Üçüncü taraf materyaller
kendi lisanslarını ve telif hakkı bildirimlerini korur; bağımlılık listesi,
korunan lisans metinleri ve harici araç koşulları için
[Üçüncü taraf bildirimlerine](../../THIRD_PARTY_NOTICES.md) bakın.

**Ticari araçları yasal yollarla edinmiş ve kullanmaya yetkili olmalısınız**;
buna IDA Pro / Hex-Rays kaynak koda çeviricileri, Hopper ve JEB, ilgili
lisansları kapsamında dahildir. R&R herhangi bir araç lisansı, anahtarı veya
etkinleştirme hakkı vermez. Deneme ve demo sürümleri; kullanıcı, özellik,
otomasyon ve çıktı paylaşımı kısıtlamaları dahil olmak üzere satıcı
koşullarına tabidir. Kırılmış kopyalar, çalıntı anahtarlar, yetkisiz anahtar
paylaşımı ve lisans kısıtlamalarının atlatılması yetkili kullanım değildir. Bu
rehberlik MIT lisansını veya üçüncü taraf lisanslarını değiştirmez.
