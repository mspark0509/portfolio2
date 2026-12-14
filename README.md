# 박민수 포트폴리오

압축을 풀고 index.html을 열거나 이 폴더를 정적 호스팅에 올리세요. VS Code Live Server로도 확인할 수 있습니다. 외부 사이트, 아이콘과 웹폰트는 인터넷 연결이 필요합니다. 미리보기가 차단되면 새 탭으로 열기를 사용하세요.

메인 카드는 index.html, 소개 본문은 projects.html, 미리보기 주소는 projects.js, 제작 소감은 resume.html에서 관리합니다. 상세 링크는 projects.html 뒤에 #haevichi, #byheydey, #coupangplay, #kwangjuyo, #arcana, #indebox 중 하나를 붙입니다.

utilities.css는 미리 생성된 Tailwind 3 스타일입니다. 기존 클래스 변경이나 일반 CSS 편집에는 빌드가 필요 없습니다. 새 유틸리티를 추가할 때는 프로젝트 루트에서 아래 명령을 실행하세요.

```
npx tailwindcss@3.4.17 -c tools/tw.cjs -i tools/in.css -o utilities.css --minify
```

stars.js는 평상시 20fps, 스크롤 시 최대 30fps로 그리며 planets.js는 궤도 계산 횟수와 전환 레이어 크기를 제한합니다. 설정값은 실측 프레임 수와 다를 수 있습니다.

데스크톱 휠은 섹션 단위로 이동합니다. 행성 이동은 planets.js의 orbit 호출 시간, 도착은 settle, 별과 휠의 이동 시간은 goToSection에서 조절합니다.
