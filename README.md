# 박민수 포트폴리오 — v7 / 제목 위계 및 굵기 조정

메인, 프로젝트 상세, 이력서·자기소개, 문의 화면으로 구성한 정적 포트폴리오입니다.
Figma [GPT 디자인](https://www.figma.com/design/ZdoNpGcxKGTflEXfoXF49X/?node-id=89-2) · [가이드](https://www.figma.com/design/ZdoNpGcxKGTflEXfoXF49X/?node-id=215-6775) · [컴포넌트](https://www.figma.com/design/ZdoNpGcxKGTflEXfoXF49X/?node-id=215-5243).

## 실행 방법

압축을 해제한 폴더에서 `index.html`을 열거나 VS Code Live Server로 실행합니다. 패키지 설치나 빌드는 필요하지 않습니다.

```bash
python -m http.server 8000
```

## 화면 구성 및 기능

- 메인: TEAM PROJECTS 4개를 한 가로 슬라이더에서 탐색합니다. 좌우 버튼·키보드 화살표·스와이프로 한 카드씩 이동합니다. PERSONAL PROJECTS 2개는 아래에 표시합니다.
- 상세: 6개 프로젝트의 기술 태그, 실제 작업 내용, 특징 및 관찰 포인트. 실시간 미리보기 Desktop / Tablet 1040 / Mobile 390 전환, 세로 미리보기 확대. 외부 서버에서 iframe을 차단할 경우 사이트 바로가기 버튼을 이용합니다.
- 메뉴: 메인에서 기존 행성 전환 유지, 서브페이지 PC·Tablet에서 메뉴 4개를 좌측 고정 정렬. Mobile은 햄버거 메뉴.
- 이력서: 제공된 20261214_Resume.PDF를 기준으로 경력·교육·팀 작업·자기소개를 정리했습니다. 증명사진·전화번호·상세 집 주소는 포함하지 않았습니다. 팀 포트폴리오 표시 분류와 이력서의 교육 프로젝트 3건은 구분했습니다.
- 문의: 메일 앱으로 작성 내용을 전달합니다(메일 앱에서 직접 전송).

## 그리드 및 브레이크포인트

| 화면 | 콘텐츠 폭 | 좌/우 여백 | 열 수/열 폭 | 거터 |
|---|---:|---:|---:|---:|
| PC 1920×1080 | 1216 | 352 / 352 | 4 / 280 | 32 |
| Tablet 1040×1194 | 824 | 168 / 48 | 4 / 188 | 24 |
| Mobile 390×844 | 350 | 20 / 20 | 4 / 80 | 10 |

PC ≥1280px, Tablet 768–1279px, Mobile ≤767px; 중간 폭은 유동형입니다. 팀 카드 PC/Tablet 2장, Mobile 1장. 콘텐츠 높이는 내용에 따라 증가합니다. URL에 `?grid=1`을 붙이면 4열 검수 오버레이를 볼 수 있습니다.

## 타이포그래피 (크기 / 행간, px)

| 역할 | PC | Tablet | Mobile |
|---|---:|---:|---:|
| Display/Name | 128/122 | 84/84 | 56/58 |
| Display/Contact | 52/64 | 48/60 | 32/44 |
| Heading/Page | 52/64 | 48/60 | 32/42 |
| Heading/Section | 36/46 | 32/42 | 24/34 |
| Heading/Card | 24/34 | 22/30 | 20/28 |
| Heading/Project Name | 28/38 | 24/34 | 22/30 |
| Body/Intro | 20/32 | 18/30 | 16/26 |
| Body/Default | 18/30 | 18/30 | 16/26 |
| Small/Label | 16/24 | 16/24 | 16/24 |
| Action/Label | 18/26 | 16/24 | 16/24 |
| Code/Body | 16/26 | 16/26 | 16/24 |

TEAM PROJECTS 및 PERSONAL PROJECTS는 페이지 제목 크기(52/48/32px)를 적용합니다. 프로젝트 카드 이미지 안의 이름은 독립된 28/24/22px 토큰을 사용합니다. 모바일 제목은 600–700 굵기로 조정하고 본문은 기존 16px 최소 크기를 유지합니다.

Inter(영문), Noto Sans KR(한글), Fira Code(기술/코드). 작은 본문 및 라벨 최소 16px. 한글 어절 단위 줄바꿈, 긴 URL·기술명은 필요 시 위치에 맞춰 줄바꿈합니다.

## 버튼

| 화면 | 최소 높이 | 상하 패딩 | 좌우 패딩 | 아이콘 간격 |
|---|---:|---:|---:|---:|
| PC | 56 | 14 | 24 | 8 |
| Tablet | 52 | 12 | 20 | 8 |
| Mobile | 44 | 10 | 12 | 6 |

2px 기본 단위 및 의미 토큰을 사용합니다. CTA는 내용 너비에 맞추고, 여러 줄인 경우 높이가 늘어납니다.

## 파일 구조

- `index.html`, `projects.html`, `resume.html`, `contact.html`
- `css/responsive-system.css`: 반응형 토큰·그리드·공통 컴포넌트. 각 화면 스타일 뒤에 로드.
- `js/showcase.js`: 팀 프로젝트 슬라이더
- `js/projects.js`: 작품 선택과 세 가지 시연 폭
- `js/planets.js`: 행성 및 페이지 탐색
- `images/`: 기존 작품 및 행성 이미지

Tailwind 유틸리티를 변경하는 경우 `npx tailwindcss@3.4.17 -c tools/tw.cjs -i tools/in.css -o css/utilities.css --minify`로 재생성할 수 있습니다.

## 검수 범위

HTML 구조, 로컬 파일·링크, JS 구문 및 모의 DOM 제어 테스트를 수행합니다. Figma 시안은 정적 이미지이며 웹 미리보기는 외부 실시간 사이트이므로 세부 표시 및 가용성이 다를 수 있습니다. 이 실행 환경에는 실제 Chromium 실행 바이너리가 없어 실제 브라우저 최종 렌더링은 배포 전 확인이 필요합니다.
