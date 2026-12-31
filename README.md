# sangjun@moon:~ — Terminal Portfolio

개발자 터미널 스타일로 구성된 초경량 정적 GitHub Pages 포트폴리오입니다.
외부 프레임워크나 빌드 도구 없이 순수 HTML / CSS / Vanilla JS로 동작합니다.

## 주요 기능

- **명령어 입력 (한글/영어)**: `home`, `about`/`소개`, `exp`/`학력`/`경력`, `papers`/`논문`, `projects`/`프로젝트`, `tools`/`제작물`, `skills`/`기술스택`, `awards`/`수상`/`특허`, `contact`/`연락처`, `cv`/`이력서`, `all`/`전체`, `help`/`도움말`, `clear`/`지우기`
- **없는 명령어 처리**: `zsh: command not found` 출력 및 유사 명령어 추천
- **터미널 UX**: `Tab` 자동완성, `↑/↓` 히스토리, `Ctrl+L` 화면 지우기, `Ctrl+C` 취소
- **사이드바 클릭 이동**: 영문 전용 슬림 사이드바에서 클릭으로 즉시 실행
- **기타**: KR/EN 전환, 다크/라이트 테마, 이메일 클릭 즉시 복사, 기술 스택 공식 SVG 로고

## 파일 구조

```text
Mcat00.github.io/
├── index.html      # 터미널 레이아웃 및 메타 태그
├── favicon.svg     # 라이트/다크 대응 경량 SVG 파비콘
├── .nojekyll       # GitHub Pages Jekyll 빌드 생략
├── .gitignore      # 로컬 테스트/OS 임시 파일 업로드 방지
├── css/
│   └── style.css   # 순수 터미널 stdout 스타일 (다크/라이트, 반응형, 인쇄 대응)
└── js/
    ├── data.js     # 포트폴리오 데이터 (실제 내용 교체 시 이 파일만 수정)
    └── app.js      # 명령어 엔진 및 섹션 렌더러
```

## 실제 데이터로 교체하기

1. `js/data.js`에서 `[DUMMY]` 항목을 실제 내용으로 교체합니다.
2. 완료 후 `showDraftNotice: true`를 `false`로 변경합니다.
3. **CV 연결**: `assets/cv.pdf` 추가 후 `profile.cv.url`에 `"assets/cv.pdf"`를 입력합니다.
4. **기술 스택 로고**: `skills` 항목에 `{ name: "React", devicon: "react" }` 또는 `{ name: "Custom", iconUrl: "assets/icons/custom.svg" }` 형태로 추가합니다.
