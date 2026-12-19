<div align="center">

<img src="../assets/rebuild-rebrand-logo.png" alt="Rebuild & Rebrand लोगो: नाम के ऊपर R&R मोनोग्राम" width="200">

# Rebuild & Rebrand

**Understand. Reimagine. Rebuild.**

कोई फ़ीचर पसंद आया? समझें कि वह कैसे काम करता है, बाइनरी स्तर तक।<br />
अपने कोडिंग एजेंट से किसी ऐप, गेम या वेबसाइट के बारे में पूछें। R&R उसे अंदर झाँकने देता है,<br />
यह समझाने देता है कि फ़ीचर कैसे काम करता है, सबूत दिखाने देता है, और आपके प्रोजेक्ट के लिए उसका एक वर्शन बनाने देता है।

[![MIT लाइसेंस](https://img.shields.io/badge/license-MIT-4F8CFF?style=flat-square)](../../LICENSE)

<sub>[English](../../README.md) · [简体中文](README_zh.md) · [繁體中文](README_zh-TW.md) · [日本語](README_ja.md) · [한국어](README_ko.md) · [Türkçe](README_tr.md) · [Русский](README_ru.md) · [Tiếng Việt](README_vi.md) · [ไทย](README_th.md) · [Deutsch](README_de.md) · [Español](README_es.md) · [Français](README_fr.md) · [Українська](README_uk.md) · [Polski](README_pl.md) · [Português (Brasil)](README_pt-BR.md) · [العربية](README_ar.md) · [فارسی](README_fa.md) · [Bahasa Indonesia](README_id.md) · [Italiano](README_it.md) · [Ελληνικά](README_el.md) · [മലയാളം](README_ml.md) · [Roman Urdu](README_ur-Latn.md) · [Română](README_ro.md) · [Български](README_bg.md) · **हिन्दी** · [Nederlands](README_nl.md) · [বাংলা](README_bn.md)</sub>

<a href="../../INSTALL.md"><img alt="शुरू करें" src="https://img.shields.io/badge/Get%20started-4F8CFF?style=for-the-badge" height="40"></a> <a href="https://github.com/BusinessBuilders/rebuild-rebrand"><img alt="GitHub पर देखें" src="https://img.shields.io/badge/View%20on%20GitHub-23262D?style=for-the-badge&logo=github&logoColor=white" height="40"></a>

<br />

<img src="../assets/readme/hero.jpg" alt="आपका कोडिंग एजेंट R&R से पूछता है कि /usr/bin/true क्या करता है। R&R उसे Hopper में खोलता है, 0x100000368 पर एंट्री पॉइंट ढूँढता है, और दो इंस्ट्रक्शन दिखाता है: mov w0, #0x0 और ret। प्रोग्राम सफलता की रिपोर्ट देकर बंद हो जाता है।" width="1000" />

<sub>R&R एक एजेंट के लिए Hopper में असली प्रोग्राम खोलता है। जवाब के साथ वे इंस्ट्रक्शन भी आते हैं जिन पर वह आधारित है।</sub>

</div>

## R&R क्या करता है

किसी ऐप में कोई फ़ीचर दिखा जो आप अपने प्रोडक्ट में चाहते हैं? अपने एजेंट से कहें कि R&R की मदद से उसकी जाँच करे। एजेंट सोर्स कोड के बिना ऐप को जाँच सकता है, समझा सकता है कि फ़ीचर कैसे काम करता है, सबूत दिखा सकता है, और आपके प्रोजेक्ट के लिए उसका एक वर्शन बना सकता है।

R&R आपके एजेंट को ऐसे टूल से जोड़ता है जिनसे नेटिव बाइनरी, JavaScript और Electron ऐप, .NET असेंबली, Android ऐप, फ़र्मवेयर, वेबसाइट, और रिकॉर्ड की गई रनटाइम व नेटवर्क गतिविधि जाँची जा सकती है। आप यही टूल अपने टर्मिनल से भी इस्तेमाल कर सकते हैं। एनालिसिस आपके कंप्यूटर पर चलता है, और नतीजों में हर निष्कर्ष के पीछे के सबूत और सीमाएँ शामिल होती हैं।

## इंस्टॉल करें

`rebuild-rebrand` npm पैकेज अभी प्रकाशित नहीं हुआ है, इसलिए फ़िलहाल R&R सोर्स से इंस्टॉल होता है। [Node.js](https://nodejs.org/) और git इंस्टॉल होने पर इसे बिल्ड करें और `rebuild-rebrand` कमांड को अपने `PATH` में जोड़ें:

```bash
git clone https://github.com/BusinessBuilders/rebuild-rebrand.git
cd rebuild-rebrand
npm ci --include=dev
npm run build:cached
npm link
```

फिर जिस प्रोजेक्ट का आप एनालिसिस करना चाहते हैं, उसके बाहर किसी भरोसेमंद फ़ोल्डर से `rebuild-rebrand setup` चलाएँ। अपना एजेंट चुनें, सेटअप प्लान को मंज़ूरी दें, फिर अपने एजेंट को रीस्टार्ट करें। सेटअप पहले आपके मौजूदा कॉन्फ़िगरेशन का बैकअप लेता है। नेटिव एनालिसिस के लिए Hopper, Ghidra, IDA या Kuna में से कोई भी इस्तेमाल हो सकता है, अगर वह आपके पास है; पूछने के बाद सेटअप आपके लिए Hopper इंस्टॉल भी कर सकता है। इसके बाद [आपकी पहली जाँच](https://businessbuilders.github.io/rebuild-rebrand/first-investigation/) का पालन करें।

[INSTALL.md](../../INSTALL.md) में हर कदम, वैकल्पिक एनालिसिस टूल, अपडेट और हटाने का तरीका बताया गया है। R&R सिर्फ़ इसी रिपॉज़िटरी से लें।

कभी AI एजेंट इस्तेमाल नहीं किया? [शुरुआती गाइड](https://businessbuilders.github.io/rebuild-rebrand/guides/new-to-ai-agents/) से शुरू करें। यह शब्द नया है? पढ़ें कि [सॉफ़्टवेयर एनालिसिस क्या है](https://businessbuilders.github.io/rebuild-rebrand/guides/what-is-software-analysis/)।

सेटअप [समर्थित एजेंट्स](../getting-started/installation.md#supported-agents) के साथ काम करता है; लोकल MCP सर्वर सपोर्ट करने वाले दूसरे एजेंट [मैनुअल रजिस्ट्रेशन](../getting-started/installation.md#mcp-registry) इस्तेमाल कर सकते हैं। [इंस्टॉलेशन गाइड](../getting-started/installation.md) में अपडेट और ट्रबलशूटिंग भी शामिल हैं।

## उदाहरण

हर उदाहरण एजेंट से पूछे गए एक सवाल से शुरू होता है। केस स्टडी पढ़कर देखें कि R&R ने कौन-से सबूत लौटाए और नतीजे की जाँच कैसे की गई।

### डायनासोर गेम: उसकी रफ़्तार बदलें

<a href="https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/"><img src="../assets/readme/dino.jpg" alt="स्पीड स्लाइडर के साथ दोबारा बनाया गया डायनासोर गेम छलाँग के बीच, एजेंट के जवाब के बगल में: स्पीड 6 से शुरू होती है और 13 से कम रहने तक हर अपडेट पर 0.001 बढ़ती है।" width="800" /></a>

वह नियम खोजें जिससे गेम तेज़ होता है, फिर स्पीड स्लाइडर के साथ उसे दोबारा बनाएँ।
[दोबारा बनाया गया गेम खेलें](https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/)

### Notion: पेज से क्लिपबोर्ड तक एक कॉपी को फ़ॉलो करें

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/"><img src="../assets/readme/notion.jpg" alt="Notion की कॉपी कार्रवाई का रास्ता: पेज से preload और main process होते हुए Electron के क्लिपबोर्ड तक, notion:clipboard:write चैनल से जुड़ा हुआ।" width="800" /></a>

कदम-दर-कदम देखें कि Notion का डेस्कटॉप ऐप टेक्स्ट और HTML कैसे कॉपी करता है, हर कदम के कोड के साथ। [केस स्टडी पढ़ें](https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/)

### Aegis: Android ऐप के लॉगिन कोड दोबारा बनाएँ

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/"><img src="../assets/readme/aegis.jpg" alt="एक डेमो जो घड़ी के समय को 30 सेकंड के ब्लॉक और छह अंकों के कोड में बदलता है, एजेंट के जवाब के बगल में: ऐप ब्लॉक नंबर को अकाउंट कुंजी के साथ मिलाकर गणना करता है।" width="800" /></a>

पता करें कि Aegis ऑथेंटिकेटर छह अंकों के लॉगिन कोड कैसे बनाता है, फिर एक ऐसी घड़ी के साथ वह गणना दोबारा बनाएँ जिसे आप आगे-पीछे कर सकते हैं। [केस स्टडी पढ़ें](https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/)

### DX-Ball: गेम की आवाज़ की बाएँ-दाएँ पैनिंग वापस निकालें

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/"><img src="../assets/readme/dx-ball.jpg" alt="DX-Ball की साउंड-पैन गणना, 0x00406400 वाले फ़ंक्शन से लेकर 3,205 मूल केस से जाँचे गए, मेंटेन किए जाने वाले C कोड तक।" width="800" /></a>

पता करें कि ईंट की जगह कैसे तय करती है कि टक्कर की आवाज़ आपको किस तरफ़ सुनाई देगी, और दोबारा बनाए गए C कोड को 3,205 केस में मूल से जाँचें।
[केस स्टडी पढ़ें](https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/) ·
N0zoM1z0 की [रीकंस्ट्रक्शन रिपॉज़िटरी](https://github.com/N0zoM1z0/dx-ball)

### CTF: एक फ़्लैग चेकर हल करें

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/"><img src="../assets/readme/ctf.jpg" alt="फ़्लैग चेकर का एक मास्क सिर्फ़ एक जगह चुनता है, एजेंट के जवाब के बगल में: 26 मास्क से 26 समीकरण बनते हैं, और उन्हें हल करने पर फ़्लैग मिलता है।" width="800" /></a>

DownUnderCTF के masked squares चैलेंज की जाँचें खोजें, उन्हें समीकरणों में बदलें, और मूल प्रोग्राम से फ़्लैग की पुष्टि करें।
[केस स्टडी पढ़ें](https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/)

### TH04: DOS गेम के बुलेट घेरे वापस निकालें

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/"><img src="../assets/readme/th04.jpg" alt="16-16 गोलियों के दो घेरे, एक स्थिर और एक खिलाड़ी पर साधा हुआ, गोलियों के बीच 16 एंगल यूनिट की दूरी।" width="800" /></a>

पता करें कि यह PC-98 गेम गोलियों के घेरे में दूरी कैसे रखता है और उसे खिलाड़ी पर कैसे साधता है।
[केस स्टडी पढ़ें](https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/) ·
N0zoM1z0 की [रीकंस्ट्रक्शन रिपॉज़िटरी](https://github.com/N0zoM1z0/th04)

[सभी केस स्टडी देखें](https://businessbuilders.github.io/rebuild-rebrand/showcase/)

R&R से कुछ दिलचस्प जाँचा? टारगेट, अपने सवाल और जो मिला उसके साथ उसे किसी [issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues) या [pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls) में शेयर करें।

## R&R कैसे काम करता है

1. **आप पूछते हैं**: अपने कंप्यूटर पर किसी ऐप, गेम या वेबसाइट के बारे में अपने एजेंट से।
2. **R&R अंदर झाँकता है**: आपके एजेंट के लिए, Hopper, Ghidra या IDA जैसे टूल की मदद से, और फ़ीचर के पीछे का कोड ढूँढता है।
3. **आपका एजेंट सबूत पढ़ता है**: कोड, वह कहाँ इस्तेमाल होता है, और क्या अब भी अज्ञात है। एजेंट R&R से आगे के सवाल भी पूछ सकता है।
4. **आपका एजेंट जो सीखा उसका इस्तेमाल करता है**: फ़ीचर समझाने के लिए, या आपके प्रोजेक्ट के लिए उसका वर्शन बनाने और टेस्ट करने के लिए।

एजेंट MCP के ज़रिए R&R से जुड़ते हैं, और कमांड-लाइन टूल भी यही कदम चलाता है।

<a id="current-status"></a>

## आप किन चीज़ों का एनालिसिस कर सकते हैं

R&R नेटिव बाइनरी, JavaScript और Electron ऐप, वेबसाइट, .NET असेंबली, Android ऐप, फ़र्मवेयर, और रिकॉर्ड की गई रनटाइम व नेटवर्क गतिविधि को कवर करता है। [समर्थित टारगेट और ज़रूरतें](../reference/supported-targets.md) और [गाइड](https://businessbuilders.github.io/rebuild-rebrand/guides/) देखें।

<a id="choosing-a-deep-analysis-provider"></a>

नेटिव डीकंपाइलेशन के लिए ऐसा प्रोवाइडर चुनें जो आपके टारगेट फ़ॉर्मेट और होस्ट OS को सपोर्ट करता हो। [डीप एनालिसिस प्रोवाइडर चुनना](../reference/supported-targets.md#choosing-a-deep-analysis-provider) देखें। पहले से Ghidra या IDA इस्तेमाल करते हैं? [AI एजेंट के साथ Ghidra या IDA इस्तेमाल करें](https://businessbuilders.github.io/rebuild-rebrand/guides/ghidra-ida-ai-agent/) देखें।

## साथ में और क्या मिलता है

- **एक कमांड-लाइन टूल।** यही एनालिसिस अपने टर्मिनल से चलाएँ, जैसे `rebuild-rebrand analyze-javascript-application /path/to/app --json`। [CLI और Evidence गाइड](../getting-started/cli.md) देखें।
- **एजेंट्स के लिए अभ्यास एनवायरनमेंट।** रिकॉर्ड किए गए वेब सेशन या Linux डेस्कटॉप ऐप की लोकल कॉपी बनाएँ, ताकि एजेंट किसी काम का अभ्यास कर सके और अपना नतीजा जाँच सके। [R&R से RL एनवायरनमेंट बनाएँ](../agent-environments-quickstart.md) देखें।

## सवाल

सोच रहे हैं कि Hopper चाहिए या नहीं, आपका ऐप अपलोड होता है या नहीं, या कुछ गड़बड़ होने पर क्या करें? [FAQ](https://businessbuilders.github.io/rebuild-rebrand/faq/) में जवाब हैं। बाकी किसी भी बात के लिए [GitHub issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues) खोलें।

## डॉक्यूमेंटेशन

वेबसाइट की [उदाहरणों वाली गाइड](https://businessbuilders.github.io/rebuild-rebrand/guides/) से शुरू करें। सटीक विकल्पों, ज़रूरी शर्तों और नतीजों के अनुबंधों के लिए:

- [इंस्टॉलेशन और सेटअप](../getting-started/installation.md): एजेंट रजिस्ट्रेशन, प्रोवाइडर कॉन्फ़िगरेशन, अपडेट और अनइंस्टॉल।
- [तैयारी की जाँच और ट्रबलशूटिंग](../getting-started/installation.md#check-readiness-for-your-task): किसी एक एजेंट या एनालिसिस इंजन की जाँच करें।
- [CLI और Evidence](../getting-started/cli.md): कमांड, प्रोवाइडर चुनना, स्नैपशॉट, इम्पोर्ट/एक्सपोर्ट और एग्ज़िट स्टेटस।
- [MCP अनुबंध](../reference/mcp-contracts.md) और [एजेंट प्रॉम्प्ट](../getting-started/mcp-prompts.md): टूल के नतीजे, सेशन और गाइड की गई जाँचें।
- [टूल कैटलॉग](../reference/mcp-contracts.md#generated-catalog): टूल, प्रोवाइडर और CLI कमांड की अपने-आप बनी सूची।

सुरक्षा कमज़ोरियों की रिपोर्ट [SECURITY.md](../../SECURITY.md) के ज़रिए करें।

## REA पर आधारित

Rebuild & Rebrand एक स्वतंत्र डिस्ट्रिब्यूशन है, जो [morluto](https://github.com/morluto) के बनाए और MIT लाइसेंस के तहत जारी ओपन सोर्स सॉफ़्टवेयर एनालिसिस टूल [REA](https://github.com/morluto/rea) से बनाया गया है। यह REA कमिट `a8cfec48ca3761c1a8f73f336d2f784d07032c6e` (वर्शन 7.1.0) से बनाया गया है।

Rebuild & Rebrand का रखरखाव [Business Builders](https://github.com/BusinessBuilders) करता है। यह REA प्रोजेक्ट से संबद्ध नहीं है और REA प्रोजेक्ट ने इसका समर्थन नहीं किया है।

- [UPSTREAM.md](../../UPSTREAM.md): मूल प्रोजेक्ट, सटीक बेस कमिट, और REA के बाद के बदलाव मर्ज करने का तरीका।
- [REBRANDING.md](../../REBRANDING.md): REA से क्या बदला, कम्पैटिबिलिटी के लिए क्या पहले जैसा रखा गया, और प्रोडक्ट का नाम फिर से बदलने का तरीका।

## योगदान

R&R में आपकी मदद का हमें बहुत इंतज़ार है! बग रिपोर्ट करने या कोई फ़ीचर सुझाने के लिए [issue खोलें](https://github.com/BusinessBuilders/rebuild-rebrand/issues), या कोड या डॉक्यूमेंटेशन सुधारने के लिए [pull request भेजें](https://github.com/BusinessBuilders/rebuild-rebrand/pulls)। डेवलपमेंट सेटअप और जाँचों के लिए [CONTRIBUTING.md](../../CONTRIBUTING.md), और वेरिफ़िकेशन के चरणों के लिए [टेस्टिंग गाइड](../development/testing.md) देखें।

R&R उन सभी लोगों की वजह से है जिन्होंने REA को बनाया, टेस्ट किया और बेहतर किया।

<a href="https://businessbuilders.github.io/rebuild-rebrand/contributors/">
  <img src="../../website/public/contributors/avatars.png" alt="REA के योगदानकर्ता" />
</a>

## अस्वीकरण

ज़िम्मेदारी से इस्तेमाल के दिशानिर्देशों के लिए [DISCLAIMER.md](../../DISCLAIMER.md) देखें।

गैरकानूनी या अनधिकृत इस्तेमाल पर प्रोजेक्ट की स्थिति R&R के सभी वर्शन, वितरण चैनलों और प्लेटफ़ॉर्म पर लागू होती है; हर कॉपी अपने लागू लाइसेंस बनाए रखती है।

R&R वैध रिसर्च, शिक्षा, इंटरऑपरेबिलिटी, सॉफ़्टवेयर संरक्षण, और ऐसे सॉफ़्टवेयर के एनालिसिस के लिए है जो आपका है या जिसे जाँचने की आपको अनुमति है।

## लाइसेंस

[MIT](../../LICENSE)

R&R के लिए लिखा गया कोड MIT लाइसेंस के तहत है। थर्ड-पार्टी सामग्री अपने-अपने लाइसेंस और कॉपीराइट नोटिस बनाए रखती है; डिपेंडेंसी सूची, सुरक्षित रखे गए लाइसेंस टेक्स्ट और बाहरी टूल की शर्तों के लिए [थर्ड-पार्टी नोटिस](../../THIRD_PARTY_NOTICES.md) देखें।

**व्यावसायिक टूल आपको वैध तरीके से प्राप्त करने होंगे और उन्हें इस्तेमाल करने का अधिकार होना चाहिए**, जिनमें IDA Pro / Hex-Rays डीकंपाइलर, Hopper और JEB शामिल हैं, उनके लागू लाइसेंस के अनुसार। R&R कोई टूल लाइसेंस, कुंजी या एक्टिवेशन का अधिकार नहीं देता। ट्रायल और डेमो वेंडर की शर्तों के अधीन रहते हैं, जिनमें यूज़र, फ़ीचर, ऑटोमेशन और आउटपुट शेयर करने की पाबंदियाँ शामिल हैं। क्रैक की गई कॉपी, चोरी की गई कुंजियाँ, कुंजियों को बिना अनुमति शेयर करना और लाइसेंस की पाबंदियों को दरकिनार करना अधिकृत नहीं है। यह मार्गदर्शन MIT या थर्ड-पार्टी लाइसेंस में कोई बदलाव नहीं करता।
