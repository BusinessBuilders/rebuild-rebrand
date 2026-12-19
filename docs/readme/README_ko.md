<div align="center">

<img src="../assets/rebuild-rebrand-logo.png" alt="Rebuild & Rebrand 로고: 이름 위에 R&R 모노그램" width="200">

# Rebuild & Rebrand

**Understand. Reimagine. Rebuild.**

마음에 드는 기능을 발견하면, 그 작동 원리를 바이너리 수준까지 이해하세요.<br />
앱, 게임, 웹사이트에 대해 코딩 에이전트에게 물어보세요. R&R을 사용하면 에이전트가 내부를 들여다보고,<br />
기능이 어떻게 작동하는지 설명하고, 근거를 보여 주고, 여러분의 프로젝트에 맞는 버전을 만들 수 있습니다.

[![MIT 라이선스](https://img.shields.io/badge/license-MIT-4F8CFF?style=flat-square)](../../LICENSE)

<sub>[English](../../README.md) · [简体中文](README_zh.md) · [繁體中文](README_zh-TW.md) · [日本語](README_ja.md) · **한국어** · [Türkçe](README_tr.md) · [Русский](README_ru.md) · [Tiếng Việt](README_vi.md) · [ไทย](README_th.md) · [Deutsch](README_de.md) · [Español](README_es.md) · [Français](README_fr.md) · [Українська](README_uk.md) · [Polski](README_pl.md) · [Português (Brasil)](README_pt-BR.md) · [العربية](README_ar.md) · [فارسی](README_fa.md) · [Bahasa Indonesia](README_id.md) · [Italiano](README_it.md) · [Ελληνικά](README_el.md) · [മലയാളം](README_ml.md) · [Roman Urdu](README_ur-Latn.md) · [Română](README_ro.md) · [Български](README_bg.md) · [हिन्दी](README_hi.md) · [Nederlands](README_nl.md) · [বাংলা](README_bn.md)</sub>

<a href="../../INSTALL.md"><img alt="시작하기" src="https://img.shields.io/badge/Get%20started-4F8CFF?style=for-the-badge" height="40"></a> <a href="https://github.com/BusinessBuilders/rebuild-rebrand"><img alt="GitHub에서 보기" src="https://img.shields.io/badge/View%20on%20GitHub-23262D?style=for-the-badge&logo=github&logoColor=white" height="40"></a>

<br />

<img src="../assets/readme/hero.jpg" alt="코딩 에이전트가 R&R에 /usr/bin/true가 무엇을 하는지 묻습니다. R&R은 Hopper에서 프로그램을 열고 0x100000368의 진입점을 찾아 mov w0, #0x0과 ret 두 명령어를 보여 줍니다. 프로그램은 성공을 보고하고 종료됩니다." width="1000" />

<sub>R&R이 에이전트를 위해 실제 프로그램을 Hopper에서 여는 모습. 답에는 그 근거가 된 명령어가 함께 나옵니다.</sub>

</div>

## R&R이 하는 일

앱에서 내 제품에도 넣고 싶은 기능을 보셨나요? 에이전트에게 R&R로 조사해 달라고 하세요. 에이전트는 소스 코드 없이 앱을 살펴보고, 기능이 어떻게 작동하는지 설명하고, 근거를 보여 주고, 여러분의 프로젝트에 맞는 버전을 만들 수 있습니다.

R&R은 에이전트를 분석 도구에 연결해 네이티브 바이너리, JavaScript 및 Electron 앱, .NET 어셈블리, Android 앱, 펌웨어, 웹사이트, 기록된 런타임 및 네트워크 활동을 살펴볼 수 있게 합니다. 같은 도구를 터미널에서도 사용할 수 있습니다. 분석은 여러분의 컴퓨터에서 실행되며, 결과에는 각 결론의 근거와 한계가 함께 담깁니다.

## 설치

`rebuild-rebrand` npm 패키지는 아직 배포되지 않았으므로, 현재 R&R은 소스에서 설치합니다. [Node.js](https://nodejs.org/)와 git을 설치한 뒤 빌드하고 `rebuild-rebrand` 명령을 `PATH`에 추가하세요.

```bash
git clone https://github.com/BusinessBuilders/rebuild-rebrand.git
cd rebuild-rebrand
npm ci --include=dev
npm run build:cached
npm link
```

그런 다음 분석하려는 프로젝트 밖의 신뢰할 수 있는 폴더에서 `rebuild-rebrand setup`을 실행하세요. 에이전트를 선택하고 설정 계획을 승인한 뒤 에이전트를 다시 시작하세요. 설정은 기존 구성을 먼저 백업합니다. 네이티브 분석에는 갖고 있다면 Hopper, Ghidra, IDA, Kuna 중 하나를 쓸 수 있으며, 설정이 동의를 받은 뒤 Hopper를 설치해 줄 수도 있습니다. 이어서 [첫 번째 조사](https://businessbuilders.github.io/rebuild-rebrand/first-investigation/)를 따라 하세요.

[INSTALL.md](../../INSTALL.md)에서 각 단계, 선택 분석 도구, 업데이트와 제거를 설명합니다. R&R은 이 저장소에서만 받으세요.

AI 에이전트를 써 본 적이 없다면 [초보자 가이드](https://businessbuilders.github.io/rebuild-rebrand/guides/new-to-ai-agents/)부터 시작하세요. 이 용어가 처음이라면 [소프트웨어 분석이란?](https://businessbuilders.github.io/rebuild-rebrand/guides/what-is-software-analysis/)을 읽으세요.

설정은 [지원되는 에이전트](../getting-started/installation.md#supported-agents)에서 작동합니다. 로컬 MCP 서버를 지원하는 다른 에이전트는 [수동 등록](../getting-started/installation.md#mcp-registry)을 사용할 수 있습니다. [설치 가이드](../getting-started/installation.md)에서는 업데이트와 문제 해결도 다룹니다.

## 사례

각 예제는 에이전트에게 던진 질문 하나로 시작합니다. 사례 연구를 읽으면 R&R이 돌려준 근거와 결과를 어떻게 검증했는지 볼 수 있습니다.

### 공룡 게임: 달리는 속도 바꾸기

<a href="https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/"><img src="../assets/readme/dino.jpg" alt="속도 슬라이더가 달린 재구성된 공룡 게임이 점프하는 모습과 에이전트의 답: 속도는 6에서 시작해 13 미만인 동안 업데이트마다 0.001씩 늘어납니다." width="800" /></a>

게임을 빨라지게 하는 규칙을 찾은 뒤, 속도 슬라이더와 함께 다시 만듭니다.
[재구성된 게임 플레이하기](https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/)

### Notion: 페이지에서 클립보드까지 복사 과정 따라가기

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/"><img src="../assets/readme/notion.jpg" alt="Notion 복사 동작의 경로: 페이지에서 프리로드와 메인 프로세스를 거쳐 Electron 클립보드까지, notion:clipboard:write 채널로 연결됩니다." width="800" /></a>

Notion 데스크톱 앱이 텍스트와 HTML을 복사하는 과정을 단계마다 코드와 함께 따라갑니다. [사례 연구 읽기](https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/)

### Aegis: Android 앱의 로그인 코드 다시 만들기

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/"><img src="../assets/readme/aegis.jpg" alt="시계 시간을 30초 블록과 여섯 자리 코드로 바꾸는 데모와 에이전트의 답: 앱은 블록 번호와 계정 키를 섞어 계산합니다." width="800" /></a>

Aegis 인증 앱이 여섯 자리 로그인 코드를 만드는 방식을 찾고, 움직일 수 있는 시계로 그 계산을 다시 만듭니다. [사례 연구 읽기](https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/)

### DX-Ball: 게임의 소리 좌우 배치 복원하기

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/"><img src="../assets/readme/dx-ball.jpg" alt="DX-Ball의 소리 좌우 배치 계산: 0x00406400의 함수에서 원본 3,205개 사례로 확인한 유지 관리용 C 코드까지." width="800" /></a>

벽돌의 위치가 부딪히는 소리가 들리는 방향을 어떻게 정하는지 복원하고, 다시 만든 C 코드를 원본과 3,205개 사례로 비교합니다.
[사례 연구 읽기](https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/) ·
N0zoM1z0의 [재구성 저장소](https://github.com/N0zoM1z0/dx-ball)

### CTF: 플래그 검사기 풀기

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/"><img src="../assets/readme/ctf.jpg" alt="플래그 검사기의 마스크 하나가 한 위치만 고르는 모습과 에이전트의 답: 마스크 26개가 방정식 26개가 되고, 이를 풀면 플래그가 나옵니다." width="800" /></a>

DownUnderCTF의 masked squares 문제에서 검사를 찾아 방정식으로 바꾸고, 원본 프로그램으로 플래그를 확인합니다.
[사례 연구 읽기](https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/)

### TH04: DOS 게임의 원형 탄막 복원하기

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/"><img src="../assets/readme/th04.jpg" alt="탄 16발로 이루어진 고리 두 개. 하나는 고정되어 있고 하나는 플레이어를 조준하며, 탄 사이 간격은 16 각도 단위입니다." width="800" /></a>

이 PC-98 게임이 원형으로 탄을 어떤 간격으로 배치하고 플레이어를 조준하는지 찾습니다.
[사례 연구 읽기](https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/) ·
N0zoM1z0의 [재구성 저장소](https://github.com/N0zoM1z0/th04)

[모든 사례 연구 보기](https://businessbuilders.github.io/rebuild-rebrand/showcase/)

R&R로 흥미로운 것을 분석해 보셨나요? 대상, 질문, 알아낸 내용을 담아 [issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues)나 [pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls)로 공유해 주세요.

## R&R의 작동 방식

1. **여러분이 질문합니다**: 컴퓨터에 있는 앱, 게임, 웹사이트에 대해 에이전트에게 묻습니다.
2. **R&R이 내부를 살펴봅니다**: Hopper, Ghidra, IDA 같은 도구로 에이전트 대신 살펴보고, 기능 뒤에 있는 코드를 찾습니다.
3. **에이전트가 근거를 읽습니다**: 코드, 그 코드가 쓰이는 곳, 아직 알 수 없는 부분을 확인합니다. R&R에 추가 질문도 할 수 있습니다.
4. **에이전트가 알아낸 것을 활용합니다**: 기능을 설명하거나, 여러분의 프로젝트에 맞는 버전을 만들고 테스트합니다.

에이전트는 MCP로 R&R에 연결되며, 명령줄 도구도 같은 단계를 실행합니다.

<a id="current-status"></a>

## 분석할 수 있는 대상

R&R은 네이티브 바이너리, JavaScript 및 Electron 앱, 웹사이트, .NET 어셈블리, Android 앱, 펌웨어, 기록된 런타임 및 네트워크 활동을 다룹니다. [지원 대상과 요구 사항](../reference/supported-targets.md)과 [가이드](https://businessbuilders.github.io/rebuild-rebrand/guides/)를 참고하세요.

<a id="choosing-a-deep-analysis-provider"></a>

네이티브 디컴파일에는 대상 형식과 호스트 OS를 지원하는 공급자를 선택하세요. [심층 분석 공급자 선택](../reference/supported-targets.md#choosing-a-deep-analysis-provider)을 참고하세요. 이미 Ghidra나 IDA를 쓰고 있다면 [AI 에이전트와 함께 Ghidra 또는 IDA 사용하기](https://businessbuilders.github.io/rebuild-rebrand/guides/ghidra-ida-ai-agent/)를 참고하세요.

## 함께 제공되는 것

- **명령줄 도구.** 같은 분석을 터미널에서 실행할 수 있습니다. 예: `rebuild-rebrand analyze-javascript-application /path/to/app --json`. [CLI 및 Evidence 가이드](../getting-started/cli.md)를 참고하세요.
- **에이전트 연습 환경.** 기록된 웹 세션이나 Linux 데스크톱 앱의 로컬 사본을 만들어, 에이전트가 작업을 연습하고 결과를 확인할 수 있게 합니다. [R&R로 RL 환경 만들기](../agent-environments-quickstart.md)를 참고하세요.

## 질문

Hopper가 필요한지, 앱이 업로드되는지, 문제가 생기면 어떻게 해야 하는지 궁금하신가요? [FAQ](https://businessbuilders.github.io/rebuild-rebrand/faq/)에 답이 있습니다. 그 밖의 내용은 [GitHub issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues)를 열어 주세요.

## 문서

먼저 웹사이트의 [실습 가이드](https://businessbuilders.github.io/rebuild-rebrand/guides/)부터 보세요. 정확한 옵션, 사전 요구 사항, 결과 규격은 다음을 참고하세요.

- [설치와 설정](../getting-started/installation.md): 에이전트 등록, 공급자 구성, 업데이트와 제거.
- [준비 상태 확인과 문제 해결](../getting-started/installation.md#check-readiness-for-your-task): 에이전트나 분석 엔진 하나를 진단합니다.
- [CLI 및 Evidence](../getting-started/cli.md): 명령, 공급자 선택, 스냅샷, 가져오기/내보내기, 종료 상태.
- [MCP 규격](../reference/mcp-contracts.md)과 [에이전트 프롬프트](../getting-started/mcp-prompts.md): 도구 결과, 세션, 안내형 조사.
- [도구 카탈로그](../reference/mcp-contracts.md#generated-catalog): 자동 생성된 도구, 공급자, CLI 명령 목록.

보안 취약점은 [SECURITY.md](../../SECURITY.md)의 절차에 따라 신고하세요.

## REA 기반

Rebuild & Rebrand는 [morluto](https://github.com/morluto)가 만들어 MIT 라이선스로 공개한 오픈 소스 소프트웨어 분석 도구 [REA](https://github.com/morluto/rea)를 바탕으로 한 독립 배포판입니다. REA 커밋 `a8cfec48ca3761c1a8f73f336d2f784d07032c6e`(버전 7.1.0)에서 빌드되었습니다.

Rebuild & Rebrand는 [Business Builders](https://github.com/BusinessBuilders)가 유지 관리합니다. REA 프로젝트와 제휴 관계가 없으며, REA 프로젝트의 보증을 받지 않았습니다.

- [UPSTREAM.md](../../UPSTREAM.md): 원래 프로젝트, 기반이 된 정확한 커밋, 그리고 REA의 이후 변경 사항을 병합하는 방법.
- [REBRANDING.md](../../REBRANDING.md): REA에서 달라진 점, 호환성을 위해 그대로 둔 점, 그리고 제품 이름을 다시 바꾸는 방법.

## 기여하기

R&R에 힘을 보태 주시면 정말 기쁩니다! 버그를 신고하거나 기능을 제안하려면 [issue를 열고](https://github.com/BusinessBuilders/rebuild-rebrand/issues), 코드나 문서를 개선하려면 [pull request를 보내 주세요](https://github.com/BusinessBuilders/rebuild-rebrand/pulls). 개발 환경 설정과 검사는 [CONTRIBUTING.md](../../CONTRIBUTING.md)를, 검증 절차는 [테스트 가이드](../development/testing.md)를 참고하세요.

R&R은 REA를 만들고, 테스트하고, 개선해 온 모든 분 덕분에 존재합니다.

<a href="https://businessbuilders.github.io/rebuild-rebrand/contributors/">
  <img src="../../website/public/contributors/avatars.png" alt="REA 기여자" />
</a>

## 면책 조항

책임 있는 사용 지침은 [DISCLAIMER.md](../../DISCLAIMER.md)를 참고하세요.

불법적이거나 허가받지 않은 사용에 대한 이 프로젝트의 입장은 R&R의 모든 버전, 배포 경로, 플랫폼에 적용되며, 각 사본은 해당 라이선스를 그대로 유지합니다.

R&R은 합법적인 연구, 교육, 상호 운용성, 소프트웨어 보존, 그리고 여러분이 소유하거나 분석을 허가받은 소프트웨어의 분석을 위한 것입니다.

## 라이선스

[MIT](../../LICENSE)

R&R이 작성한 코드는 MIT 라이선스로 제공됩니다. 서드파티 자료는 각자의 라이선스와 저작권 고지를 유지합니다. 의존성 목록, 보존된 라이선스 전문, 외부 도구 약관은 [서드파티 고지](../../THIRD_PARTY_NOTICES.md)를 참고하세요.

**상용 도구는 합법적으로 입수하고 사용 권한을 얻어야 합니다.** 여기에는 IDA Pro / Hex-Rays 디컴파일러, Hopper, JEB가 포함되며, 각 도구에 적용되는 라이선스를 따라야 합니다. R&R은 도구 라이선스, 키, 활성화 권한을 일절 부여하지 않습니다. 체험판과 데모는 사용자, 기능, 자동화, 출력 공유 제한을 포함한 공급업체 약관을 계속 따릅니다. 크랙된 사본, 도난당한 키, 무단 키 공유, 라이선스 제한 우회는 허용되지 않습니다. 이 지침은 MIT 라이선스나 서드파티 라이선스를 변경하지 않습니다.
