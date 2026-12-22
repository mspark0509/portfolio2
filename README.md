# 박민수 포트폴리오

HTML, CSS, JavaScript로 제작한 정적 포트폴리오입니다.
패키지 설치 및 빌드 없이 index.html을 열거나 VS Code Live Server로 실행할 수 있습니다.

## 파일 구성

- index.html : 메인 및 프로젝트 카드
- projects.html : 프로젝트 상세 및 실시간 미리보기
- resume.html : 프로젝트 소감, 이력서, 자기소개서
- contact.html : 문의
- css/reset.css : 기본 초기화
- css/common.css : 색상, 배경, 공통 디자인
- css/layout.css : 구성 요소별 기본 레이아웃
- css/index.css, projects.css, resume.css : 페이지별 스타일 (문의 페이지는 resume.css의 일부 공통 스타일 사용)
- css/planets.css : 행성 및 별 메뉴
- css/responsive.css : 화면 크기별 스타일과 기존 디자인 보정
- js/arrival.js : 페이지 전환 초기 상태
- js/common.js : 스크롤 진행 표시, 그리드 검수
- js/stars.js : 별 배경 애니메이션
- js/planets.js : 행성 메뉴, 별 내비게이션, 모바일 메뉴, 휠 이동
- js/showcase.js : 팀 프로젝트 및 모바일 개인 프로젝트 슬라이드
- js/projects.js : 프로젝트 선택, 미리보기 화면 크기 전환
- js/contact.js : 문의 폼과 알림
- images/icons/ : GitHub, Vercel 배포 아이콘
- images/ : 기존 프로젝트 및 행성 이미지

## 수정 파일 적용

기존 프로젝트 폴더에 압축을 풀고 같은 이름의 파일을 덮어씁니다.
아래 파일은 더 이상 사용하지 않으므로 직접 삭제합니다.

- css/utilities.css
- css/responsive-system.css
- tools/in.css
- tools/tw.cjs

tools 폴더가 비어 있다면 삭제해도 됩니다.
기존 images 폴더의 프로젝트/행성 이미지 및 변경되지 않은 js 파일은 유지합니다.

Pretendard 웹폰트와 기존 Font Awesome 아이콘은 디자인 변경 방지를 위해 기존 CDN 연결을 유지합니다.
실시간 프로젝트 미리보기는 외부 배포 사이트에 대한 연결이므로 인터넷 연결이 필요합니다.

## 검수

기존 4개 HTML의 본문 텍스트, 로컬 CSS/JS/이미지 연결, JavaScript 구문을 대조했습니다.
실제 브라우저 실행 파일 미설치로 PC/태블릿/모바일 렌더링 및 외부 iframe 표시의 최종 육안 검수는 수행하지 못했습니다.
