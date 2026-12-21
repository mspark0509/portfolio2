# 박민수 포트폴리오

프로젝트 소개, 제작 소감 및 자기소개, 연락처를 담은 정적 포트폴리오입니다.

## 실행
`index.html`을 열거나 VS Code Live Server로 실행합니다. 별도 설치나 빌드 없이 동작합니다.

## 주요 파일
- `index.html` — 메인
- `projects.html` — 프로젝트 상세 및 사이트 미리보기
- `resume.html` — 제작 소감과 자기소개
- `contact.html` — 연락처 및 메일 작성
- `css/common.css` — 공통 레이아웃과 배경
- `css/index.css`, `css/projects.css`, `css/resume.css` — 페이지별 CSS
- `css/planets.css`, `js/planets.js`, `js/stars.js` — 행성 메뉴, 섹션 이동, 별 배경
- `js/common.js`, `js/projects.js`, `js/contact.js` — 스크롤 진행률, 상세 탭, 메일 작성
- `images/` — 프로젝트 및 행성 이미지

미리보기 주소는 `js/projects.js`에서 관리합니다. 외부 사이트의 프레임 정책으로 미리보기가 제한될 때는 새 탭으로 사이트를 열 수 있습니다. 문의 폼은 기본 메일 앱에 작성 내용을 전달하며, 메일 앱에서 직접 전송해야 합니다.

## Tailwind 스타일
`css/utilities.css`는 Tailwind 3으로 생성된 CSS입니다. 유틸리티 클래스를 새로 추가하는 경우에만 루트에서 다시 생성합니다.

```bash
npx tailwindcss@3.4.17 -c tools/tw.cjs -i tools/in.css -o css/utilities.css --minify
```


## 반응형 설계 시스템 (v4 · 모바일 시각 밀도 개선)

Figma [GPT 디자인 페이지](https://www.figma.com/design/ZdoNpGcxKGTflEXfoXF49X/?node-id=89-2),
[가이드](https://www.figma.com/design/ZdoNpGcxKGTflEXfoXF49X/?node-id=215-6775),
[컴포넌트](https://www.figma.com/design/ZdoNpGcxKGTflEXfoXF49X/?node-id=215-5243)와 맞춘 반응형 구현입니다.
모든 HTML이 마지막에 공통 `css/responsive-system.css`를 불러옵니다. 기존 페이지 데이터, 행성 메뉴, 별 효과, 외부 링크, 폼 동작을 보존했습니다.

### 4열 레이아웃 그리드
| 대표 화면 | 콘텐츠 폭 | 좌 / 우 | 열 폭 | 거터 |
|---|---:|---:|---:|---:|
| PC 1920 | 1216px | 352 / 352px | 280px | 32px |
| Tablet 834 | 592px | 104 / 138px | 130px | 24px |
| Mobile 390 | 350px | 20 / 20px | 80px | 10px |

- PC ≥ 1024px, Tablet 768–1023px, Mobile ≤ 767px.
- 대표 해상도의 수치를 기준으로 하되 실제 화면은 유동형. 좁은 PC(1024–1369px)는 4개 정보 카드를 2열로 전환합니다.
- 프로젝트 카드는 2열 → 1열 → 1열. 정보 카드는 4열 → 2열 → 1열. 작품 선택 탭은 3열 → 3열 → 2열.
- Mobile의 *세로* 카드 간격은 20px, *열* 거터는 10px.
- 디자인 검수 시 주소에 `?grid=1`을 추가하면 4열 레이아웃 오버레이가 나타납니다. 기본 화면에는 노출되지 않습니다.
- 태블릿은 행성 내비게이션 및 섹션 레일이 위치하므로 좌우 비대칭 여백을 사용합니다.
- 화면보다 내용이 긴 경우 가변 높이 및 자연 스크롤을 허용합니다.

### 유형별 타이포그래피 (크기 / 행간, px)
| 역할 | PC | Tablet | Mobile |
|---|---:|---:|---:|
| Display / Name | 128 / 122 | 80 / 76 | 48 / 48 |
| Display / Contact | 48 / 60 | 38 / 48 | 24 / 34 |
| Heading / Page | 30 / 38 | 28 / 36 | 20 / 28 |
| Heading / Section | 24 / 32 | 22 / 30 | 18 / 26 |
| Heading / Card | 20 / 28 | 18 / 26 | 14 / 22 |
| Body / Intro | 16 / 28 | 15 / 26 | 13 / 22 |
| Body / Default | 14 / 24 | 14 / 22 | 12 / 20 |
| Body / Small | 12 / 20 | 12 / 18 | 11 / 18 |
| Action / Label | 14 / 22 | 13 / 20 | 11 / 18 |
| Code / Body | 14 / 24 | 13 / 22 | 11 / 18 |
| Code / Kicker | 12 / 18 | 11 / 18 | 10 / 16 |
| Label / Nav | 14 / 22 | 12 / 18 | 11 / 18 |

### 컴포넌트
헤딩 간격 12 / 10 / 12px, 섹션 마커 32 / 28 / 22px, 정보 카드 패딩 32 / 24 / 22px, 상세 카드 패딩 16 / 14 / 18px, 프로젝트 카드 패딩 24 / 20 / 20px. Mobile은 제목 Medium(500), 이름 Bold(700), 상세 카드 간격 20px, 상위 섹션 간격 28px, 문의 폼 패딩 24px, 세로 간격 16px 적용. PC·Tablet 수치는 변경하지 않았습니다.
기존 CTA 최소 높이 48px, 입력 컨트롤 44px 이상. 모바일 실제 입력 글자는 브라우저 자동 확대 방지용 16px(디자인 입력 예시보다 크게 유지).
디자인 시안은 정적 프로젝트 이미지이고, 웹은 기존 실시간 iframe을 유지하므로 외부 사이트 내용이나 가용성에 따라 다를 수 있습니다.
웹에는 실제 CSS `word-break: keep-all`과 긴 URL을 위한 `overflow-wrap: anywhere`를 사용하고, 모바일 프로젝트 제목은 어절 경계에서 개행합니다.

### 실행 및 검수
```bash
python -m http.server 8000
```
브라우저에서 `http://localhost:8000/index.html`을 열고 1920×1080 / 834×1194 / 390×844 및 320px·768px·1024px 경계 폭을 확인하세요.
정적 검수: HTML의 중복 ID 및 로컬 링크·리소스, CSS 토큰 참조, JS 문법 검증, 6개 프로젝트 탭 및 2개 미리보기 모드 전환 로직의 모의 DOM 테스트. Chromium 바이너리를 사용할 수 없는 실행 환경이라 브라우저 렌더링 자동 검수는 완료하지 못했습니다. 배포 전에 실제 디바이스에서 최종 확인하세요.
