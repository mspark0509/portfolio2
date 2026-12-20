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
