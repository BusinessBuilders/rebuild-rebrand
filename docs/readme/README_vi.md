<div align="center">

<img src="../assets/rebuild-rebrand-logo.png" alt="Logo Rebuild & Rebrand: chữ lồng R&R phía trên tên" width="200">

# Rebuild & Rebrand

**Understand. Reimagine. Rebuild.**

Thấy một tính năng bạn thích? Hãy hiểu cách nó hoạt động, xuống tận mức nhị phân.<br />
Hỏi agent lập trình của bạn về một ứng dụng, trò chơi hay trang web. R&R giúp agent nhìn vào bên trong,<br />
giải thích tính năng hoạt động ra sao, đưa ra bằng chứng và dựng một phiên bản cho dự án của bạn.

[![Giấy phép MIT](https://img.shields.io/badge/license-MIT-4F8CFF?style=flat-square)](../../LICENSE)

<sub>[English](../../README.md) · [简体中文](README_zh.md) · [繁體中文](README_zh-TW.md) · [日本語](README_ja.md) · [한국어](README_ko.md) · [Türkçe](README_tr.md) · [Русский](README_ru.md) · **Tiếng Việt** · [ไทย](README_th.md) · [Deutsch](README_de.md) · [Español](README_es.md) · [Français](README_fr.md) · [Українська](README_uk.md) · [Polski](README_pl.md) · [Português (Brasil)](README_pt-BR.md) · [العربية](README_ar.md) · [فارسی](README_fa.md) · [Bahasa Indonesia](README_id.md) · [Italiano](README_it.md) · [Ελληνικά](README_el.md) · [മലയാളം](README_ml.md) · [Roman Urdu](README_ur-Latn.md) · [Română](README_ro.md) · [Български](README_bg.md) · [हिन्दी](README_hi.md) · [Nederlands](README_nl.md) · [বাংলা](README_bn.md)</sub>

<a href="../../INSTALL.md"><img alt="Bắt đầu" src="https://img.shields.io/badge/Get%20started-4F8CFF?style=for-the-badge" height="40"></a> <a href="https://github.com/BusinessBuilders/rebuild-rebrand"><img alt="Xem trên GitHub" src="https://img.shields.io/badge/View%20on%20GitHub-23262D?style=for-the-badge&logo=github&logoColor=white" height="40"></a>

<br />

<img src="../assets/readme/hero.jpg" alt="Agent lập trình hỏi R&R xem /usr/bin/true làm gì. R&R mở chương trình trong Hopper, tìm thấy điểm vào tại 0x100000368 và hiển thị hai lệnh: mov w0, #0x0 và ret. Chương trình báo thành công rồi thoát." width="1000" />

<sub>R&R mở một chương trình thật trong Hopper cho agent. Câu trả lời đi kèm các lệnh làm căn cứ cho nó.</sub>

</div>

## R&R làm được gì

Thấy một tính năng trong ứng dụng mà bạn muốn có trong sản phẩm của mình? Hãy nhờ agent tìm hiểu nó bằng R&R. Agent có thể kiểm tra ứng dụng mà không cần mã nguồn, giải thích tính năng hoạt động ra sao, đưa ra bằng chứng và dựng một phiên bản cho dự án của bạn.

R&R kết nối agent của bạn với các công cụ để kiểm tra binary native, ứng dụng JavaScript và Electron, assembly .NET, ứng dụng Android, firmware, trang web, cùng hoạt động runtime và mạng đã được ghi lại. Bạn cũng có thể dùng chính các công cụ đó từ terminal. Việc phân tích chạy trên máy tính của bạn, và kết quả kèm theo bằng chứng cùng giới hạn đứng sau mỗi kết luận.

## Cài đặt

Gói npm `rebuild-rebrand` chưa được phát hành, nên hiện nay R&R được cài từ mã nguồn. Khi đã có [Node.js](https://nodejs.org/) và git, hãy build và đưa lệnh `rebuild-rebrand` vào `PATH`:

```bash
git clone https://github.com/BusinessBuilders/rebuild-rebrand.git
cd rebuild-rebrand
npm ci --include=dev
npm run build:cached
npm link
```

Sau đó chạy `rebuild-rebrand setup` từ một thư mục đáng tin cậy nằm ngoài dự án bạn định phân tích. Chọn agent, duyệt kế hoạch thiết lập, rồi khởi động lại agent. Trình thiết lập sẽ sao lưu cấu hình hiện có trước. Phân tích native có thể dùng Hopper, Ghidra, IDA hoặc Kuna nếu bạn đã có một trong số đó; trình thiết lập có thể cài Hopper cho bạn sau khi hỏi ý kiến. Tiếp theo, làm theo [lần phân tích đầu tiên](https://businessbuilders.github.io/rebuild-rebrand/first-investigation/).

[INSTALL.md](../../INSTALL.md) trình bày từng bước, các công cụ phân tích tùy chọn, cách cập nhật và gỡ cài đặt. Chỉ lấy R&R từ kho mã này.

Chưa từng dùng AI agent? Hãy bắt đầu với [hướng dẫn cho người mới](https://businessbuilders.github.io/rebuild-rebrand/guides/new-to-ai-agents/). Mới nghe thuật ngữ này? Đọc [phân tích phần mềm là gì](https://businessbuilders.github.io/rebuild-rebrand/guides/what-is-software-analysis/).

Trình thiết lập hoạt động với [các agent được hỗ trợ](../getting-started/installation.md#supported-agents); các agent khác hỗ trợ máy chủ MCP cục bộ có thể dùng [đăng ký thủ công](../getting-started/installation.md#mcp-registry). [Hướng dẫn cài đặt](../getting-started/installation.md) cũng trình bày cách cập nhật và xử lý sự cố.

## Ví dụ tiêu biểu

Mỗi ví dụ bắt đầu bằng một câu hỏi cho agent. Đọc phần nghiên cứu tình huống để xem bằng chứng R&R trả về và cách kết quả được kiểm chứng.

### Trò chơi khủng long: đổi tốc độ chạy

<a href="https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/"><img src="../assets/readme/dino.jpg" alt="Trò chơi khủng long được dựng lại đang nhảy, có thanh trượt tốc độ, bên cạnh câu trả lời của agent: tốc độ bắt đầu từ 6 và tăng 0,001 mỗi lần cập nhật khi còn dưới 13." width="800" /></a>

Tìm quy tắc khiến trò chơi tăng tốc, rồi dựng lại nó với thanh trượt tốc độ.
[Chơi bản dựng lại](https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/)

### Notion: lần theo một thao tác sao chép từ trang đến clipboard

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/"><img src="../assets/readme/notion.jpg" alt="Đường đi của thao tác sao chép trong Notion, từ trang qua preload và main process đến clipboard của Electron, nối với nhau bằng kênh notion:clipboard:write." width="800" /></a>

Lần theo từng bước cách ứng dụng desktop Notion sao chép văn bản và HTML, kèm đoạn mã ở mỗi bước. [Đọc nghiên cứu tình huống](https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/)

### Aegis: dựng lại mã đăng nhập của một ứng dụng Android

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/"><img src="../assets/readme/aegis.jpg" alt="Bản demo biến giờ đồng hồ thành khối 30 giây và mã sáu chữ số, bên cạnh câu trả lời của agent: ứng dụng kết hợp số thứ tự khối với khóa tài khoản." width="800" /></a>

Tìm cách ứng dụng xác thực Aegis tạo mã đăng nhập sáu chữ số, rồi dựng lại phép tính đó với một chiếc đồng hồ bạn có thể chỉnh. [Đọc nghiên cứu tình huống](https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/)

### DX-Ball: khôi phục cách trò chơi chia âm thanh trái/phải

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/"><img src="../assets/readme/dx-ball.jpg" alt="Phép tính chia âm thanh trái/phải của DX-Ball, từ hàm tại 0x00406400 đến mã C dễ bảo trì đã được đối chiếu với 3.205 trường hợp gốc." width="800" /></a>

Khôi phục cách vị trí của viên gạch quyết định bạn nghe tiếng va chạm ở phía nào, và kiểm tra mã C dựng lại so với bản gốc trong 3.205 trường hợp.
[Đọc nghiên cứu tình huống](https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/) ·
[Kho mã dựng lại](https://github.com/N0zoM1z0/dx-ball) của N0zoM1z0

### CTF: giải một trình kiểm tra flag

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/"><img src="../assets/readme/ctf.jpg" alt="Một mặt nạ của trình kiểm tra flag chỉ chọn một vị trí, bên cạnh câu trả lời của agent: 26 mặt nạ cho 26 phương trình, và giải chúng sẽ ra flag." width="800" /></a>

Tìm các phép kiểm tra trong thử thách masked squares của DownUnderCTF, biến chúng thành phương trình, rồi xác nhận flag bằng chương trình gốc.
[Đọc nghiên cứu tình huống](https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/)

### TH04: khôi phục vòng đạn của một trò chơi DOS

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/"><img src="../assets/readme/th04.jpg" alt="Hai vòng đạn, mỗi vòng 16 viên, một vòng cố định và một vòng nhắm vào người chơi, các viên cách nhau 16 đơn vị góc." width="800" /></a>

Tìm cách trò chơi PC-98 này chia đều một vòng đạn và nhắm nó vào người chơi.
[Đọc nghiên cứu tình huống](https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/) ·
[Kho mã dựng lại](https://github.com/N0zoM1z0/th04) của N0zoM1z0

[Xem tất cả nghiên cứu tình huống](https://businessbuilders.github.io/rebuild-rebrand/showcase/)

Đã dùng R&R với thứ gì đó thú vị? Hãy chia sẻ trong một [issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues) hoặc [pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls), kèm mục tiêu, câu hỏi của bạn và những gì bạn tìm thấy.

## R&R hoạt động thế nào

1. **Bạn hỏi** agent về một ứng dụng, trò chơi hay trang web trên máy tính của bạn.
2. **R&R nhìn vào bên trong** thay cho agent, dùng các công cụ như Hopper, Ghidra hoặc IDA, và tìm ra đoạn mã đứng sau tính năng.
3. **Agent đọc bằng chứng**: đoạn mã, nơi nó được dùng và những gì vẫn chưa rõ. Agent có thể hỏi thêm R&R.
4. **Agent dùng những gì đã biết** để giải thích tính năng, hoặc dựng và kiểm thử một phiên bản cho dự án của bạn.

Agent kết nối với R&R qua MCP, và công cụ dòng lệnh chạy đúng các bước đó.

<a id="current-status"></a>

## Những gì bạn có thể phân tích

R&R hỗ trợ binary native, ứng dụng JavaScript và Electron, trang web, assembly .NET, ứng dụng Android, firmware, cùng hoạt động runtime và mạng đã được ghi lại. Xem [các mục tiêu được hỗ trợ và yêu cầu](../reference/supported-targets.md) và [các hướng dẫn](https://businessbuilders.github.io/rebuild-rebrand/guides/).

<a id="choosing-a-deep-analysis-provider"></a>

Để dịch ngược mã native, hãy chọn một nhà cung cấp hỗ trợ định dạng của mục tiêu và hệ điều hành của máy. Xem [chọn nhà cung cấp phân tích chuyên sâu](../reference/supported-targets.md#choosing-a-deep-analysis-provider). Đã dùng Ghidra hoặc IDA? Xem [dùng Ghidra hoặc IDA với AI agent](https://businessbuilders.github.io/rebuild-rebrand/guides/ghidra-ida-ai-agent/).

## Đi kèm

- **Một công cụ dòng lệnh.** Chạy cùng kiểu phân tích từ terminal, ví dụ `rebuild-rebrand analyze-javascript-application /path/to/app --json`. Xem [hướng dẫn CLI và Evidence](../getting-started/cli.md).
- **Môi trường luyện tập cho agent.** Dựng bản sao cục bộ của một phiên web đã ghi lại hoặc một ứng dụng desktop Linux để agent luyện một tác vụ và kiểm tra kết quả. Xem [Xây dựng môi trường RL với R&R](../agent-environments-quickstart.md).

## Câu hỏi

Bạn băn khoăn có cần Hopper không, ứng dụng của bạn có bị tải lên không, hay phải làm gì khi có lỗi? [FAQ](https://businessbuilders.github.io/rebuild-rebrand/faq/) có câu trả lời. Với mọi điều khác, hãy mở một [GitHub issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues).

## Tài liệu

Bắt đầu với [các hướng dẫn thực hành](https://businessbuilders.github.io/rebuild-rebrand/guides/) trên trang web. Để biết chính xác các tùy chọn, điều kiện tiên quyết và quy ước kết quả:

- [Cài đặt và thiết lập](../getting-started/installation.md): đăng ký agent, cấu hình nhà cung cấp, cập nhật và gỡ cài đặt.
- [Kiểm tra mức sẵn sàng và xử lý sự cố](../getting-started/installation.md#check-readiness-for-your-task): chẩn đoán một agent hoặc một engine phân tích.
- [CLI và Evidence](../getting-started/cli.md): lệnh, chọn nhà cung cấp, snapshot, nhập/xuất và trạng thái thoát.
- [Quy ước MCP](../reference/mcp-contracts.md) và [prompt cho agent](../getting-started/mcp-prompts.md): kết quả công cụ, phiên làm việc và các cuộc tìm hiểu có hướng dẫn.
- [Danh mục công cụ](../reference/mcp-contracts.md#generated-catalog): danh sách công cụ, nhà cung cấp và lệnh CLI được tạo tự động.

Báo cáo lỗ hổng bảo mật qua [SECURITY.md](../../SECURITY.md).

## Dựa trên REA

Rebuild & Rebrand là một bản phân phối độc lập được xây dựng từ [REA](https://github.com/morluto/rea), công cụ phân tích phần mềm mã nguồn mở của [morluto](https://github.com/morluto), phát hành theo giấy phép MIT. Bản này được xây dựng từ commit REA `a8cfec48ca3761c1a8f73f336d2f784d07032c6e` (phiên bản 7.1.0).

Rebuild & Rebrand do [Business Builders](https://github.com/BusinessBuilders) duy trì. Dự án không liên kết với dự án REA và không được dự án REA xác nhận.

- [UPSTREAM.md](../../UPSTREAM.md): dự án gốc, commit gốc chính xác và cách hợp nhất các thay đổi sau này của REA.
- [REBRANDING.md](../../REBRANDING.md): những gì đã thay đổi so với REA, những gì giữ nguyên để tương thích và cách đổi tên sản phẩm một lần nữa.

## Đóng góp

Chúng tôi rất mong bạn cùng góp sức cho R&R! [Mở một issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues) để báo lỗi hoặc đề xuất tính năng, hoặc [gửi pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls) để cải thiện mã hoặc tài liệu. Xem [CONTRIBUTING.md](../../CONTRIBUTING.md) để biết cách thiết lập môi trường phát triển và các bước kiểm tra, và [hướng dẫn kiểm thử](../development/testing.md) cho các luồng xác minh.

R&R tồn tại nhờ tất cả những người đã xây dựng, kiểm thử và cải thiện REA.

<a href="https://businessbuilders.github.io/rebuild-rebrand/contributors/">
  <img src="../../website/public/contributors/avatars.png" alt="Những người đóng góp cho REA" />
</a>

## Tuyên bố miễn trừ

Xem hướng dẫn sử dụng có trách nhiệm trong [DISCLAIMER.md](../../DISCLAIMER.md).

Lập trường của dự án về việc sử dụng bất hợp pháp hoặc trái phép áp dụng cho mọi phiên bản, kênh phân phối và nền tảng của R&R; mỗi bản sao vẫn giữ các giấy phép áp dụng cho nó.

R&R dành cho nghiên cứu hợp pháp, giáo dục, khả năng tương tác, bảo tồn phần mềm và phân tích phần mềm mà bạn sở hữu hoặc được phép kiểm tra.

## Giấy phép

[MIT](../../LICENSE)

Mã do R&R viết được cấp phép theo MIT. Tài liệu của bên thứ ba giữ nguyên giấy phép và thông báo bản quyền riêng; xem [Thông báo về bên thứ ba](../../THIRD_PARTY_NOTICES.md) để biết danh sách phụ thuộc, các văn bản giấy phép được lưu giữ và điều khoản của công cụ bên ngoài.

**Bạn phải có được các công cụ thương mại một cách hợp pháp và được phép sử dụng chúng**, bao gồm IDA Pro / trình dịch ngược Hex-Rays, Hopper và JEB, theo giấy phép áp dụng của chúng. R&R không cấp bất kỳ giấy phép công cụ, khóa hay quyền kích hoạt nào. Bản dùng thử và bản demo vẫn chịu điều khoản của nhà cung cấp, bao gồm các giới hạn về người dùng, tính năng, tự động hóa và chia sẻ đầu ra. Bản bẻ khóa, khóa bị đánh cắp, chia sẻ khóa trái phép và vượt qua giới hạn giấy phép đều không được phép. Hướng dẫn này không sửa đổi giấy phép MIT hay giấy phép của bên thứ ba.
