# 김연지 포트폴리오

Next.js 16 (App Router) + TypeScript + Tailwind CSS v3 + MDX. 작업 기준 문서는 `PORTFOLIO_PLAN.md`입니다.

## 실행

```powershell
npm install
npm run dev
```

> ⚠️ 프로젝트 경로에 한글(`김연지`)이 있으면 Next.js 네이티브 컴파일러(SWC)가 크래시합니다.
> 그래서 이 프로젝트는 영문 경로 `C:\dev\portfolio`에 둡니다.

## 배포 (GitHub Pages)

- `main`에 푸시하면 `.github/workflows/deploy.yml`이 빌드해서 `https://<계정>.github.io/<저장소>/`에 올린다.
- 처음 한 번: 저장소 Settings → Pages → Source를 **GitHub Actions**로 바꾼다.
- 정적 파일(`out/`)로 내보내므로 서버 기능(로그인, 미들웨어, 이미지 최적화)은 쓸 수 없다.
- 하위 경로(`/<저장소>`)는 환경변수 `NEXT_PUBLIC_BASE_PATH`로 준다. 로컬에서 같은 모습으로 확인하려면:

```powershell
$env:NEXT_PUBLIC_BASE_PATH = "/portfolio-2026"; npm run build   # out/ 생성
```

- `public/`의 파일을 `<img>`, `<video>`에 쓸 때는 `lib/asset.ts`의 `asset("/경로")`를 거친다.

## 구조

```
app/
  (site)/              사이트 화면 (헤더 포함 레이아웃)
    page.tsx           홈: 한 줄 소개 + 프로젝트 카드
    projects/[slug]/   프로젝트 상세 (MDX 본문)
    about/             소개·경력·스킬·서브 프로젝트
  globals.css          Tailwind 엔트리 (폰트 → 공통 토큰 → 사이트 토큰 → base 순서)
  styles/tokens/site.css  이 사이트 전용 토큰 (공통 토큰 덮어쓰기·추가)
tailwind.config.js     preset 적용 + 사이트 전용 값(theme.extend)
postcss.config.js      tailwindcss + autoprefixer
content/
  projects/*.mdx       프로젝트 본문 (요약 · 결과 · 문제 및 설계 과정)
  images/              대외비 성격 이미지 (public/에 두지 않음)
lib/
  projects.ts          프로젝트 목록·메타데이터
mdx-components.tsx     MDX 요소 스타일
```

## Tailwind 사용 규칙

- spacing은 px 단위: `p-16` = 16px, `gap-24` = 24px
- 색은 semantic 토큰 사용: `bg-primary`, `text-muted-foreground`, `border-border` 등 (Tailwind 기본 팔레트 `bg-blue-500` 등은 없음)
- 텍스트는 Figma Text Style 유틸리티 사용: `font-heading-1~6`, `font-body-{xs~5xl}-{regular|medium|semibold|bold}`
- v3는 모르는 클래스를 에러 없이 버리므로, 새 클래스를 쓰면 빌드 CSS에 생성됐는지 확인

## 보안

- 로그인(비밀번호) 기능은 없다. 누구나 열 수 있으므로 대외비 자료를 넣지 않는다
- 모든 페이지 `noindex, nofollow` 메타 + `X-Robots-Tag` 헤더 + `robots.txt` 전체 차단
