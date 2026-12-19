<div align="center">

<img src="../assets/rebuild-rebrand-logo.png" alt="Logo Rebuild & Rebrand: monogram R&R di atas nama" width="200">

# Rebuild & Rebrand

**Understand. Reimagine. Rebuild.**

Melihat fitur yang Anda suka? Pahami cara kerjanya, hingga ke tingkat biner.<br />
Tanyakan kepada agen pemrograman Anda tentang aplikasi, game, atau situs web. R&R membuatnya bisa melihat ke dalam,<br />
menjelaskan cara kerja sebuah fitur, menunjukkan buktinya, dan membuat versinya untuk proyek Anda.

[![Lisensi MIT](https://img.shields.io/badge/license-MIT-4F8CFF?style=flat-square)](../../LICENSE)

<sub>[English](../../README.md) · [简体中文](README_zh.md) · [繁體中文](README_zh-TW.md) · [日本語](README_ja.md) · [한국어](README_ko.md) · [Türkçe](README_tr.md) · [Русский](README_ru.md) · [Tiếng Việt](README_vi.md) · [ไทย](README_th.md) · [Deutsch](README_de.md) · [Español](README_es.md) · [Français](README_fr.md) · [Українська](README_uk.md) · [Polski](README_pl.md) · [Português (Brasil)](README_pt-BR.md) · [العربية](README_ar.md) · [فارسی](README_fa.md) · **Bahasa Indonesia** · [Italiano](README_it.md) · [Ελληνικά](README_el.md) · [മലയാളം](README_ml.md) · [Roman Urdu](README_ur-Latn.md) · [Română](README_ro.md) · [Български](README_bg.md) · [हिन्दी](README_hi.md) · [Nederlands](README_nl.md) · [বাংলা](README_bn.md)</sub>

<a href="../../INSTALL.md"><img alt="Mulai" src="https://img.shields.io/badge/Get%20started-4F8CFF?style=for-the-badge" height="40"></a> <a href="https://github.com/BusinessBuilders/rebuild-rebrand"><img alt="Lihat di GitHub" src="https://img.shields.io/badge/View%20on%20GitHub-23262D?style=for-the-badge&logo=github&logoColor=white" height="40"></a>

<br />

<img src="../assets/readme/hero.jpg" alt="Agen pemrograman Anda bertanya kepada R&R apa yang dilakukan /usr/bin/true. R&R membukanya di Hopper, menemukan titik masuk di 0x100000368, dan menampilkan dua instruksi: mov w0, #0x0 dan ret. Program melaporkan berhasil lalu keluar." width="1000" />

<sub>R&R membuka program sungguhan di Hopper untuk agen. Jawabannya disertai instruksi yang mendasarinya.</sub>

</div>

## Apa yang dilakukan R&R

Melihat fitur di sebuah aplikasi yang ingin Anda miliki di produk sendiri? Minta agen Anda menyelidikinya dengan R&R. Agen dapat memeriksa aplikasi tanpa kode sumbernya, menjelaskan cara kerja fitur, menunjukkan buktinya, dan membuat versinya untuk proyek Anda.

R&R menghubungkan agen Anda dengan alat untuk memeriksa biner native, aplikasi JavaScript dan Electron, assembly .NET, aplikasi Android, firmware, situs web, serta aktivitas runtime dan jaringan yang direkam. Anda juga bisa memakai alat yang sama dari terminal. Analisis berjalan di komputer Anda, dan hasilnya menyertakan bukti serta batasan di balik setiap kesimpulan.

## Instalasi

Paket npm `rebuild-rebrand` belum diterbitkan, jadi untuk saat ini R&R diinstal dari kode sumber. Setelah [Node.js](https://nodejs.org/) dan git terpasang, build R&R lalu tambahkan perintah `rebuild-rebrand` ke `PATH` Anda:

```bash
git clone https://github.com/BusinessBuilders/rebuild-rebrand.git
cd rebuild-rebrand
npm ci --include=dev
npm run build:cached
npm link
```

Lalu jalankan `rebuild-rebrand setup` dari folder tepercaya di luar proyek yang akan Anda analisis. Pilih agen Anda, setujui rencana penyiapan, lalu mulai ulang agen. Penyiapan mencadangkan konfigurasi yang ada terlebih dahulu. Analisis native dapat memakai Hopper, Ghidra, IDA, atau Kuna jika Anda sudah memilikinya; penyiapan juga dapat menginstal Hopper untuk Anda setelah meminta persetujuan. Kemudian ikuti [investigasi pertama Anda](https://businessbuilders.github.io/rebuild-rebrand/first-investigation/).

[INSTALL.md](../../INSTALL.md) membahas setiap langkah, alat analisis opsional, pembaruan, dan penghapusan. Dapatkan R&R hanya dari repositori ini.

Belum pernah memakai agen AI? Mulailah dengan [panduan pemula](https://businessbuilders.github.io/rebuild-rebrand/guides/new-to-ai-agents/). Baru mengenal istilahnya? Baca [apa itu analisis perangkat lunak](https://businessbuilders.github.io/rebuild-rebrand/guides/what-is-software-analysis/).

Penyiapan berfungsi dengan [agen yang didukung](../getting-started/installation.md#supported-agents); agen lain yang mendukung server MCP lokal dapat memakai [registrasi manual](../getting-started/installation.md#mcp-registry). [Panduan instalasi](../getting-started/installation.md) juga membahas pembaruan dan pemecahan masalah.

## Contoh

Setiap contoh dimulai dengan satu pertanyaan kepada agen. Baca studi kasusnya untuk melihat bukti yang dikembalikan R&R dan cara hasilnya diperiksa.

### Game dinosaurus: ubah kecepatan larinya

<a href="https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/"><img src="../assets/readme/dino.jpg" alt="Game dinosaurus yang dibangun ulang sedang melompat dengan slider kecepatan, di samping jawaban agen: kecepatan dimulai dari 6 dan bertambah 0,001 setiap pembaruan selama masih di bawah 13." width="800" /></a>

Temukan aturan yang membuat game makin cepat, lalu bangun ulang dengan slider kecepatan.
[Mainkan game hasil bangun ulang](https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/)

### Notion: ikuti proses salin dari halaman ke papan klip

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/"><img src="../assets/readme/notion.jpg" alt="Jalur aksi salin Notion, dari halaman melalui preload dan proses utama ke papan klip Electron, dihubungkan oleh kanal notion:clipboard:write." width="800" /></a>

Telusuri langkah demi langkah cara aplikasi desktop Notion menyalin teks dan HTML, beserta kode di setiap langkah. [Baca studi kasus](https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/)

### Aegis: bangun ulang kode login aplikasi Android

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/"><img src="../assets/readme/aegis.jpg" alt="Demo yang mengubah waktu jam menjadi blok 30 detik dan kode enam digit, di samping jawaban agen: aplikasi menggabungkan nomor blok dengan kunci akun." width="800" /></a>

Temukan cara autentikator Aegis membuat kode login enam digit, lalu bangun ulang perhitungannya dengan jam yang bisa Anda geser. [Baca studi kasus](https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/)

### DX-Ball: pulihkan pengaturan suara kiri-kanan sebuah game

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/"><img src="../assets/readme/dx-ball.jpg" alt="Perhitungan suara kiri-kanan DX-Ball, dari fungsi di 0x00406400 hingga kode C yang mudah dirawat dan sudah diperiksa terhadap 3.205 kasus asli." width="800" /></a>

Pulihkan cara posisi bata menentukan arah tempat Anda mendengar benturan, lalu periksa kode C hasil bangun ulang terhadap aslinya dalam 3.205 kasus.
[Baca studi kasus](https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/) ·
[Repositori rekonstruksi](https://github.com/N0zoM1z0/dx-ball) oleh N0zoM1z0

### CTF: pecahkan pemeriksa flag

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/"><img src="../assets/readme/ctf.jpg" alt="Salah satu mask pemeriksa flag memilih satu posisi, di samping jawaban agen: 26 mask menghasilkan 26 persamaan, dan menyelesaikannya menghasilkan flag." width="800" /></a>

Temukan pemeriksaan dalam tantangan masked squares DownUnderCTF, ubah menjadi persamaan, lalu konfirmasi flag dengan program aslinya.
[Baca studi kasus](https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/)

### TH04: pulihkan lingkaran peluru game DOS

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/"><img src="../assets/readme/th04.jpg" alt="Dua lingkaran berisi 16 peluru, satu diam dan satu diarahkan ke pemain, dengan jarak 16 satuan sudut." width="800" /></a>

Temukan cara game PC-98 ini mengatur jarak lingkaran peluru dan mengarahkannya ke pemain.
[Baca studi kasus](https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/) ·
[Repositori rekonstruksi](https://github.com/N0zoM1z0/th04) oleh N0zoM1z0

[Lihat semua studi kasus](https://businessbuilders.github.io/rebuild-rebrand/showcase/)

Pernah memakai R&R untuk sesuatu yang menarik? Bagikan dalam [issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues) atau [pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls) beserta targetnya, pertanyaan Anda, dan temuan Anda.

## Cara kerja R&R

1. **Anda bertanya** kepada agen tentang aplikasi, game, atau situs web di komputer Anda.
2. **R&R melihat ke dalamnya** untuk agen Anda, memakai alat seperti Hopper, Ghidra, atau IDA, dan menemukan kode di balik fitur tersebut.
3. **Agen membaca buktinya**: kode, tempat kode itu digunakan, dan apa yang masih belum diketahui. Agen dapat mengajukan pertanyaan lanjutan kepada R&R.
4. **Agen memakai apa yang dipelajarinya** untuk menjelaskan fitur, atau membangun dan menguji versinya untuk proyek Anda.

Agen terhubung ke R&R melalui MCP, dan alat baris perintah menjalankan langkah yang sama.

<a id="current-status"></a>

## Apa yang bisa Anda analisis

R&R mencakup biner native, aplikasi JavaScript dan Electron, situs web, assembly .NET, aplikasi Android, firmware, serta aktivitas runtime dan jaringan yang direkam. Lihat [target dan persyaratan yang didukung](../reference/supported-targets.md) serta [panduan](https://businessbuilders.github.io/rebuild-rebrand/guides/).

<a id="choosing-a-deep-analysis-provider"></a>

Untuk dekompilasi native, pilih penyedia yang mendukung format target dan OS host Anda. Lihat [memilih penyedia analisis mendalam](../reference/supported-targets.md#choosing-a-deep-analysis-provider). Sudah memakai Ghidra atau IDA? Lihat [gunakan Ghidra atau IDA dengan agen AI](https://businessbuilders.github.io/rebuild-rebrand/guides/ghidra-ida-ai-agent/).

## Juga tersedia

- **Alat baris perintah.** Jalankan analisis yang sama dari terminal, misalnya `rebuild-rebrand analyze-javascript-application /path/to/app --json`. Lihat [panduan CLI dan Evidence](../getting-started/cli.md).
- **Lingkungan latihan untuk agen.** Bangun salinan lokal dari sesi web yang direkam atau aplikasi desktop Linux agar agen dapat berlatih mengerjakan tugas dan memeriksa hasilnya. Lihat [Bangun lingkungan RL dengan R&R](../agent-environments-quickstart.md).

## Pertanyaan

Penasaran apakah Anda butuh Hopper, apakah aplikasi Anda diunggah, atau apa yang harus dilakukan saat ada masalah? [FAQ](https://businessbuilders.github.io/rebuild-rebrand/faq/) punya jawabannya. Untuk hal lain, buka [GitHub issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues).

## Dokumentasi

Mulailah dengan [panduan praktik](https://businessbuilders.github.io/rebuild-rebrand/guides/) di situs web. Untuk opsi, prasyarat, dan kontrak hasil yang tepat:

- [Instalasi dan penyiapan](../getting-started/installation.md): registrasi agen, konfigurasi penyedia, pembaruan, dan pencopotan.
- [Kesiapan dan pemecahan masalah](../getting-started/installation.md#check-readiness-for-your-task): mendiagnosis satu agen atau mesin analisis.
- [CLI dan Evidence](../getting-started/cli.md): perintah, pemilihan penyedia, snapshot, impor/ekspor, dan status keluar.
- [Kontrak MCP](../reference/mcp-contracts.md) dan [prompt agen](../getting-started/mcp-prompts.md): hasil alat, sesi, dan investigasi terpandu.
- [Katalog alat](../reference/mcp-contracts.md#generated-catalog): inventaris alat, penyedia, dan perintah CLI yang dihasilkan otomatis.

Laporkan kerentanan melalui [SECURITY.md](../../SECURITY.md).

## Berbasis REA

Rebuild & Rebrand adalah distribusi independen yang dibangun dari [REA](https://github.com/morluto/rea), alat analisis perangkat lunak open source karya [morluto](https://github.com/morluto) yang dirilis dengan lisensi MIT. Distribusi ini dibangun dari commit REA `a8cfec48ca3761c1a8f73f336d2f784d07032c6e` (versi 7.1.0).

Rebuild & Rebrand dikelola oleh [Business Builders](https://github.com/BusinessBuilders). Proyek ini tidak berafiliasi dengan dan tidak didukung oleh proyek REA.

- [UPSTREAM.md](../../UPSTREAM.md): proyek asli, commit dasar yang tepat, dan cara menggabungkan perubahan REA berikutnya.
- [REBRANDING.md](../../REBRANDING.md): apa yang berubah dari REA, apa yang tetap sama demi kompatibilitas, dan cara mengganti nama produk lagi.

## Berkontribusi

Kami senang sekali jika Anda mau membantu R&R! [Buka issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues) untuk melaporkan bug atau mengusulkan fitur, atau [kirim pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls) untuk memperbaiki kode atau dokumentasi. Lihat [CONTRIBUTING.md](../../CONTRIBUTING.md) untuk penyiapan pengembangan dan pemeriksaan, serta [panduan pengujian](../development/testing.md) untuk jalur verifikasi.

R&R ada berkat semua orang yang membangun, menguji, dan menyempurnakan REA.

<a href="https://businessbuilders.github.io/rebuild-rebrand/contributors/">
  <img src="../../website/public/contributors/avatars.png" alt="Kontributor REA" />
</a>

## Penafian

Lihat [DISCLAIMER.md](../../DISCLAIMER.md) untuk panduan penggunaan yang bertanggung jawab.

Sikap proyek terhadap penggunaan ilegal atau tanpa izin berlaku untuk semua versi, saluran distribusi, dan platform R&R; setiap salinan tetap terikat pada lisensinya yang berlaku.

R&R ditujukan untuk riset yang sah, pendidikan, interoperabilitas, pelestarian perangkat lunak, dan analisis perangkat lunak yang Anda miliki atau yang boleh Anda periksa.

## Lisensi

[MIT](../../LICENSE)

Kode yang ditulis untuk R&R dilisensikan dengan MIT. Materi pihak ketiga tetap memakai lisensi dan pemberitahuan hak ciptanya sendiri; lihat [Pemberitahuan pihak ketiga](../../THIRD_PARTY_NOTICES.md) untuk inventaris dependensi, teks lisensi yang disimpan, dan ketentuan alat eksternal.

**Anda harus memperoleh alat komersial secara sah dan berwenang menggunakannya**, termasuk IDA Pro / dekompiler Hex-Rays, Hopper, dan JEB, sesuai lisensi yang berlaku. R&R tidak memberikan lisensi alat, kunci, atau hak aktivasi apa pun. Versi uji coba dan demo tetap tunduk pada ketentuan vendor, termasuk batasan pengguna, fitur, otomatisasi, dan berbagi keluaran. Salinan bajakan, kunci curian, berbagi kunci tanpa izin, dan mengakali batasan lisensi tidak diizinkan. Panduan ini tidak mengubah lisensi MIT atau lisensi pihak ketiga.
