<div align="center">

<img src="../assets/rebuild-rebrand-logo.png" alt="โลโก้ Rebuild & Rebrand: โมโนแกรม R&R อยู่เหนือชื่อ" width="200">

# Rebuild & Rebrand

**Understand. Reimagine. Rebuild.**

เห็นฟีเจอร์ที่ชอบแล้วใช่ไหม เข้าใจว่ามันทำงานอย่างไร ลึกลงไปถึงระดับไบนารี<br />
ถามเอเจนต์เขียนโค้ดของคุณเกี่ยวกับแอป เกม หรือเว็บไซต์ R&R ช่วยให้เอเจนต์มองเข้าไปข้างใน<br />
อธิบายว่าฟีเจอร์ทำงานอย่างไร แสดงหลักฐาน และสร้างเวอร์ชันสำหรับโปรเจกต์ของคุณ

[![สัญญาอนุญาต MIT](https://img.shields.io/badge/license-MIT-4F8CFF?style=flat-square)](../../LICENSE)

<sub>[English](../../README.md) · [简体中文](README_zh.md) · [繁體中文](README_zh-TW.md) · [日本語](README_ja.md) · [한국어](README_ko.md) · [Türkçe](README_tr.md) · [Русский](README_ru.md) · [Tiếng Việt](README_vi.md) · **ไทย** · [Deutsch](README_de.md) · [Español](README_es.md) · [Français](README_fr.md) · [Українська](README_uk.md) · [Polski](README_pl.md) · [Português (Brasil)](README_pt-BR.md) · [العربية](README_ar.md) · [فارسی](README_fa.md) · [Bahasa Indonesia](README_id.md) · [Italiano](README_it.md) · [Ελληνικά](README_el.md) · [മലയാളം](README_ml.md) · [Roman Urdu](README_ur-Latn.md) · [Română](README_ro.md) · [Български](README_bg.md) · [हिन्दी](README_hi.md) · [Nederlands](README_nl.md) · [বাংলা](README_bn.md)</sub>

<a href="../../INSTALL.md"><img alt="เริ่มต้นใช้งาน" src="https://img.shields.io/badge/Get%20started-4F8CFF?style=for-the-badge" height="40"></a> <a href="https://github.com/BusinessBuilders/rebuild-rebrand"><img alt="ดูบน GitHub" src="https://img.shields.io/badge/View%20on%20GitHub-23262D?style=for-the-badge&logo=github&logoColor=white" height="40"></a>

<br />

<img src="../assets/readme/hero.jpg" alt="เอเจนต์เขียนโค้ดถาม R&R ว่า /usr/bin/true ทำอะไร R&R เปิดโปรแกรมใน Hopper พบจุดเริ่มต้นที่ 0x100000368 และแสดงสองคำสั่ง: mov w0, #0x0 และ ret โปรแกรมรายงานว่าสำเร็จแล้วจบการทำงาน" width="1000" />

<sub>R&R เปิดโปรแกรมจริงใน Hopper ให้เอเจนต์ คำตอบมาพร้อมคำสั่งที่เป็นที่มาของคำตอบนั้น</sub>

</div>

## R&R ทำอะไรได้

เห็นฟีเจอร์ในแอปที่อยากได้ในผลิตภัณฑ์ของคุณเองใช่ไหม ขอให้เอเจนต์ตรวจสอบด้วย R&R เอเจนต์ตรวจดูแอปได้โดยไม่ต้องมีซอร์สโค้ด อธิบายว่าฟีเจอร์ทำงานอย่างไร แสดงหลักฐาน และสร้างเวอร์ชันสำหรับโปรเจกต์ของคุณ

R&R เชื่อมเอเจนต์ของคุณกับเครื่องมือสำหรับตรวจดูไบนารีแบบเนทีฟ แอป JavaScript และ Electron, .NET assembly, แอป Android, เฟิร์มแวร์, เว็บไซต์ และกิจกรรมขณะรันและกิจกรรมเครือข่ายที่บันทึกไว้ คุณใช้เครื่องมือชุดเดียวกันจากเทอร์มินัลได้ด้วย การวิเคราะห์ทำงานบนคอมพิวเตอร์ของคุณ และผลลัพธ์จะแสดงหลักฐานและข้อจำกัดเบื้องหลังข้อสรุปแต่ละข้อ

## การติดตั้ง

แพ็กเกจ npm `rebuild-rebrand` ยังไม่ได้เผยแพร่ ตอนนี้จึงติดตั้ง R&R จากซอร์ส เมื่อติดตั้ง [Node.js](https://nodejs.org/) และ git แล้ว ให้บิลด์และเพิ่มคำสั่ง `rebuild-rebrand` ลงใน `PATH`:

```bash
git clone https://github.com/BusinessBuilders/rebuild-rebrand.git
cd rebuild-rebrand
npm ci --include=dev
npm run build:cached
npm link
```

จากนั้นรัน `rebuild-rebrand setup` จากโฟลเดอร์ที่เชื่อถือได้ซึ่งอยู่นอกโปรเจกต์ที่คุณจะวิเคราะห์ เลือกเอเจนต์ อนุมัติแผนการตั้งค่า แล้วรีสตาร์ตเอเจนต์ การตั้งค่าจะสำรองการกำหนดค่าเดิมของคุณก่อน การวิเคราะห์แบบเนทีฟใช้ Hopper, Ghidra, IDA หรือ Kuna ได้หากคุณมีอยู่แล้ว และการตั้งค่าสามารถติดตั้ง Hopper ให้หลังจากถามคุณก่อน จากนั้นทำตาม[การวิเคราะห์ครั้งแรกของคุณ](https://businessbuilders.github.io/rebuild-rebrand/first-investigation/)

[INSTALL.md](../../INSTALL.md) อธิบายแต่ละขั้นตอน เครื่องมือวิเคราะห์เสริม การอัปเดต และการลบ ดาวน์โหลด R&R จาก repository นี้เท่านั้น

ไม่เคยใช้เอเจนต์ AI มาก่อนใช่ไหม เริ่มจาก[คู่มือสำหรับผู้เริ่มต้น](https://businessbuilders.github.io/rebuild-rebrand/guides/new-to-ai-agents/) เพิ่งเคยได้ยินคำนี้ใช่ไหม อ่าน[การวิเคราะห์ซอฟต์แวร์คืออะไร](https://businessbuilders.github.io/rebuild-rebrand/guides/what-is-software-analysis/)

การตั้งค่าใช้ได้กับ[เอเจนต์ที่รองรับ](../getting-started/installation.md#supported-agents) เอเจนต์อื่นที่รองรับเซิร์ฟเวอร์ MCP ในเครื่องใช้[การลงทะเบียนด้วยตนเอง](../getting-started/installation.md#mcp-registry)ได้ [คู่มือการติดตั้ง](../getting-started/installation.md)ยังอธิบายการอัปเดตและการแก้ปัญหาด้วย

## ตัวอย่างผลงาน

แต่ละตัวอย่างเริ่มจากคำถามเดียวที่ถามเอเจนต์ อ่านกรณีศึกษาเพื่อดูหลักฐานที่ R&R ส่งกลับมา และวิธีตรวจสอบผลลัพธ์

### เกมไดโนเสาร์: เปลี่ยนความเร็วในการวิ่ง

<a href="https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/"><img src="../assets/readme/dino.jpg" alt="เกมไดโนเสาร์ที่สร้างขึ้นใหม่กำลังกระโดด พร้อมแถบเลื่อนความเร็ว ข้างคำตอบของเอเจนต์: ความเร็วเริ่มที่ 6 และเพิ่มขึ้นครั้งละ 0.001 ในแต่ละการอัปเดตขณะที่ยังต่ำกว่า 13" width="800" /></a>

หากฎที่ทำให้เกมเร็วขึ้น แล้วสร้างเกมขึ้นใหม่พร้อมแถบเลื่อนความเร็ว
[เล่นเกมที่สร้างขึ้นใหม่](https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/)

### Notion: ติดตามการคัดลอกจากหน้าไปยังคลิปบอร์ด

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/"><img src="../assets/readme/notion.jpg" alt="เส้นทางการคัดลอกของ Notion จากหน้าผ่าน preload และ main process ไปยังคลิปบอร์ดของ Electron โดยเชื่อมกันด้วยช่อง notion:clipboard:write" width="800" /></a>

ติดตามทีละขั้นว่าแอปเดสก์ท็อปของ Notion คัดลอกข้อความและ HTML อย่างไร พร้อมโค้ดของแต่ละขั้น [อ่านกรณีศึกษา](https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/)

### Aegis: สร้างรหัสเข้าสู่ระบบของแอป Android ขึ้นใหม่

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/"><img src="../assets/readme/aegis.jpg" alt="เดโมที่แปลงเวลาบนนาฬิกาเป็นช่วงเวลา 30 วินาทีและรหัสหกหลัก ข้างคำตอบของเอเจนต์: แอปนำหมายเลขช่วงเวลามารวมกับคีย์ของบัญชี" width="800" /></a>

หาว่าแอป Aegis Authenticator สร้างรหัสเข้าสู่ระบบหกหลักอย่างไร แล้วสร้างการคำนวณนั้นขึ้นใหม่ด้วยนาฬิกาที่คุณเลื่อนได้ [อ่านกรณีศึกษา](https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/)

### DX-Ball: กู้คืนการกำหนดเสียงซ้าย-ขวาของเกม

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/"><img src="../assets/readme/dx-ball.jpg" alt="การคำนวณเสียงซ้าย-ขวาของ DX-Ball ตั้งแต่ฟังก์ชันที่ 0x00406400 ไปจนถึงโค้ด C ที่ดูแลต่อได้ ซึ่งตรวจเทียบกับกรณีจากต้นฉบับ 3,205 กรณี" width="800" /></a>

กู้คืนว่าตำแหน่งของอิฐกำหนดทิศทางที่คุณได้ยินเสียงชนอย่างไร และตรวจโค้ด C ที่สร้างขึ้นใหม่เทียบกับต้นฉบับใน 3,205 กรณี
[อ่านกรณีศึกษา](https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/) ·
[repository การสร้างใหม่](https://github.com/N0zoM1z0/dx-ball) โดย N0zoM1z0

### CTF: ไขตัวตรวจ flag

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/"><img src="../assets/readme/ctf.jpg" alt="มาสก์หนึ่งของตัวตรวจ flag เลือกตำแหน่งเดียว ข้างคำตอบของเอเจนต์: มาสก์ 26 ตัวให้สมการ 26 สมการ และการแก้สมการเหล่านั้นจะได้ flag" width="800" /></a>

หาการตรวจในโจทย์ masked squares ของ DownUnderCTF แปลงเป็นสมการ แล้วยืนยัน flag กับโปรแกรมต้นฉบับ
[อ่านกรณีศึกษา](https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/)

### TH04: กู้คืนวงกระสุนของเกม DOS

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/"><img src="../assets/readme/th04.jpg" alt="วงกระสุนสองวง วงละ 16 นัด วงหนึ่งอยู่กับที่ อีกวงเล็งไปที่ผู้เล่น โดยกระสุนห่างกัน 16 หน่วยมุม" width="800" /></a>

หาว่าเกม PC-98 นี้จัดระยะวงกระสุนและเล็งไปที่ผู้เล่นอย่างไร
[อ่านกรณีศึกษา](https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/) ·
[repository การสร้างใหม่](https://github.com/N0zoM1z0/th04) โดย N0zoM1z0

[ดูกรณีศึกษาทั้งหมด](https://businessbuilders.github.io/rebuild-rebrand/showcase/)

เคยใช้ R&R กับสิ่งที่น่าสนใจไหม แบ่งปันได้ใน [issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues) หรือ [pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls) พร้อมเป้าหมาย คำถามของคุณ และสิ่งที่คุณค้นพบ

## R&R ทำงานอย่างไร

1. **คุณถาม** เอเจนต์เกี่ยวกับแอป เกม หรือเว็บไซต์บนคอมพิวเตอร์ของคุณ
2. **R&R มองเข้าไปข้างใน** แทนเอเจนต์ของคุณ โดยใช้เครื่องมืออย่าง Hopper, Ghidra หรือ IDA และหาโค้ดที่อยู่เบื้องหลังฟีเจอร์
3. **เอเจนต์อ่านหลักฐาน**: โค้ด ตำแหน่งที่โค้ดถูกใช้ และสิ่งที่ยังไม่รู้ เอเจนต์ถามคำถามต่อกับ R&R ได้
4. **เอเจนต์ใช้สิ่งที่ได้เรียนรู้** เพื่ออธิบายฟีเจอร์ หรือสร้างและทดสอบเวอร์ชันสำหรับโปรเจกต์ของคุณ

เอเจนต์เชื่อมต่อกับ R&R ผ่าน MCP และเครื่องมือบรรทัดคำสั่งก็ทำขั้นตอนเดียวกัน

<a id="current-status"></a>

## สิ่งที่คุณวิเคราะห์ได้

R&R ครอบคลุมไบนารีแบบเนทีฟ แอป JavaScript และ Electron, เว็บไซต์, .NET assembly, แอป Android, เฟิร์มแวร์ และกิจกรรมขณะรันและกิจกรรมเครือข่ายที่บันทึกไว้ ดู[เป้าหมายที่รองรับและข้อกำหนด](../reference/supported-targets.md) และ[คู่มือ](https://businessbuilders.github.io/rebuild-rebrand/guides/)

<a id="choosing-a-deep-analysis-provider"></a>

สำหรับการดีคอมไพล์แบบเนทีฟ ให้เลือกผู้ให้บริการที่รองรับรูปแบบไฟล์เป้าหมายและระบบปฏิบัติการของเครื่อง ดู[การเลือกผู้ให้บริการวิเคราะห์เชิงลึก](../reference/supported-targets.md#choosing-a-deep-analysis-provider) ใช้ Ghidra หรือ IDA อยู่แล้วใช่ไหม ดู[ใช้ Ghidra หรือ IDA กับเอเจนต์ AI](https://businessbuilders.github.io/rebuild-rebrand/guides/ghidra-ida-ai-agent/)

## สิ่งที่มาด้วย

- **เครื่องมือบรรทัดคำสั่ง** รันการวิเคราะห์แบบเดียวกันจากเทอร์มินัล เช่น `rebuild-rebrand analyze-javascript-application /path/to/app --json` ดู[คู่มือ CLI และ Evidence](../getting-started/cli.md)
- **สภาพแวดล้อมฝึกหัดสำหรับเอเจนต์** สร้างสำเนาในเครื่องของเซสชันเว็บที่บันทึกไว้หรือแอปเดสก์ท็อป Linux เพื่อให้เอเจนต์ฝึกทำงานและตรวจผลลัพธ์ ดู[สร้างสภาพแวดล้อม RL ด้วย R&R](../agent-environments-quickstart.md)

## คำถาม

สงสัยว่าต้องใช้ Hopper ไหม แอปของคุณจะถูกอัปโหลดหรือเปล่า หรือควรทำอย่างไรเมื่อมีปัญหา [FAQ](https://businessbuilders.github.io/rebuild-rebrand/faq/) มีคำตอบ สำหรับเรื่องอื่น ๆ ให้เปิด [GitHub issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues)

## เอกสาร

เริ่มจาก[คู่มือพร้อมตัวอย่าง](https://businessbuilders.github.io/rebuild-rebrand/guides/)บนเว็บไซต์ สำหรับตัวเลือก ข้อกำหนดเบื้องต้น และรูปแบบผลลัพธ์ที่แน่นอน:

- [การติดตั้งและการตั้งค่า](../getting-started/installation.md): การลงทะเบียนเอเจนต์ การกำหนดค่าผู้ให้บริการ การอัปเดต และการถอนการติดตั้ง
- [การตรวจความพร้อมและการแก้ปัญหา](../getting-started/installation.md#check-readiness-for-your-task): วินิจฉัยเอเจนต์หรือเอนจินวิเคราะห์ทีละตัว
- [CLI และ Evidence](../getting-started/cli.md): คำสั่ง การเลือกผู้ให้บริการ สแนปช็อต การนำเข้า/ส่งออก และสถานะการออก
- [สัญญา MCP](../reference/mcp-contracts.md) และ[พรอมต์สำหรับเอเจนต์](../getting-started/mcp-prompts.md): ผลลัพธ์ของเครื่องมือ เซสชัน และการตรวจสอบแบบมีคำแนะนำ
- [แคตตาล็อกเครื่องมือ](../reference/mcp-contracts.md#generated-catalog): รายการเครื่องมือ ผู้ให้บริการ และคำสั่ง CLI ที่สร้างขึ้นอัตโนมัติ

รายงานช่องโหว่ผ่าน [SECURITY.md](../../SECURITY.md)

## พัฒนาต่อยอดจาก REA

Rebuild & Rebrand เป็นดิสทริบิวชันอิสระที่สร้างจาก [REA](https://github.com/morluto/rea) เครื่องมือวิเคราะห์ซอฟต์แวร์แบบโอเพนซอร์สโดย [morluto](https://github.com/morluto) ซึ่งเผยแพร่ภายใต้สัญญาอนุญาต MIT โดยสร้างจาก commit ของ REA `a8cfec48ca3761c1a8f73f336d2f784d07032c6e` (เวอร์ชัน 7.1.0)

Rebuild & Rebrand ดูแลโดย [Business Builders](https://github.com/BusinessBuilders) และไม่ได้เกี่ยวข้องหรือได้รับการรับรองจากโปรเจกต์ REA

- [UPSTREAM.md](../../UPSTREAM.md): โปรเจกต์ต้นฉบับ commit ที่ใช้เป็นฐาน และวิธีรวมการเปลี่ยนแปลงที่ REA ทำภายหลัง
- [REBRANDING.md](../../REBRANDING.md): สิ่งที่เปลี่ยนไปจาก REA สิ่งที่คงไว้เหมือนเดิมเพื่อความเข้ากันได้ และวิธีเปลี่ยนชื่อผลิตภัณฑ์อีกครั้ง

## ร่วมพัฒนา

เรายินดีมากที่คุณจะช่วยพัฒนา R&R! [เปิด issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues) เพื่อรายงานบั๊กหรือเสนอฟีเจอร์ หรือ[ส่ง pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls) เพื่อปรับปรุงโค้ดหรือเอกสาร ดูการตั้งค่าสำหรับพัฒนาและการตรวจสอบได้ที่ [CONTRIBUTING.md](../../CONTRIBUTING.md) และขั้นตอนการตรวจยืนยันใน[คู่มือการทดสอบ](../development/testing.md)

R&R มีอยู่ได้เพราะทุกคนที่สร้าง ทดสอบ และปรับปรุง REA

<a href="https://businessbuilders.github.io/rebuild-rebrand/contributors/">
  <img src="../../website/public/contributors/avatars.png" alt="ผู้มีส่วนร่วมใน REA" />
</a>

## ข้อจำกัดความรับผิดชอบ

ดูแนวทางการใช้งานอย่างรับผิดชอบใน [DISCLAIMER.md](../../DISCLAIMER.md)

จุดยืนของโปรเจกต์ต่อการใช้งานที่ผิดกฎหมายหรือไม่ได้รับอนุญาตครอบคลุม R&R ทุกเวอร์ชัน ทุกช่องทางการเผยแพร่ และทุกแพลตฟอร์ม โดยแต่ละสำเนายังคงอยู่ภายใต้สัญญาอนุญาตที่เกี่ยวข้อง

R&R มีไว้สำหรับการวิจัยที่ชอบด้วยกฎหมาย การศึกษา การทำงานร่วมกันระหว่างระบบ การอนุรักษ์ซอฟต์แวร์ และการวิเคราะห์ซอฟต์แวร์ที่คุณเป็นเจ้าของหรือได้รับอนุญาตให้ตรวจสอบ

## สัญญาอนุญาต

[MIT](../../LICENSE)

โค้ดที่ R&R เขียนขึ้นใช้สัญญาอนุญาต MIT เนื้อหาของบุคคลที่สามยังคงใช้สัญญาอนุญาตและประกาศลิขสิทธิ์ของตนเอง ดูรายการ dependency ข้อความสัญญาอนุญาตที่เก็บรักษาไว้ และเงื่อนไขของเครื่องมือภายนอกได้ที่[ประกาศเกี่ยวกับบุคคลที่สาม](../../THIRD_PARTY_NOTICES.md)

**คุณต้องได้รับเครื่องมือเชิงพาณิชย์มาโดยชอบด้วยกฎหมายและได้รับอนุญาตให้ใช้งาน** ซึ่งรวมถึง IDA Pro / ตัวดีคอมไพล์ Hex-Rays, Hopper และ JEB ภายใต้สัญญาอนุญาตที่เกี่ยวข้อง R&R ไม่ได้ให้สัญญาอนุญาต คีย์ หรือสิทธิ์ในการเปิดใช้งานเครื่องมือใด ๆ รุ่นทดลองและเดโมยังคงอยู่ภายใต้เงื่อนไขของผู้จำหน่าย รวมถึงข้อจำกัดด้านผู้ใช้ ฟีเจอร์ ระบบอัตโนมัติ และการแบ่งปันผลลัพธ์ สำเนาที่ถูกแคร็ก คีย์ที่ถูกขโมย การแบ่งปันคีย์โดยไม่ได้รับอนุญาต และการหลีกเลี่ยงข้อจำกัดของสัญญาอนุญาตเป็นสิ่งที่ไม่ได้รับอนุญาต แนวทางนี้ไม่ได้แก้ไขสัญญาอนุญาต MIT หรือสัญญาอนุญาตของบุคคลที่สาม
