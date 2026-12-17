# 김연지 포트폴리오

Next.js 16 (App Router) + TypeScript + Tailwind CSS v3(사내 디자인 시스템 preset) + MDX. 작업 기준 문서는 `PORTFOLIO_PLAN.md`입니다.

## 실행

```powershell
npm install
npm run dev
```

제작 기간에는 비밀번호 없이 열립니다. 포트폴리오가 완성되면 비밀번호를 설정합니다:

```powershell
Copy-Item .env.example .env.local   # PORTFOLIO_PASSWORD 값 입력 후 dev 서버 재시작
```

배포(Vercel)에서는 `PORTFOLIO_PASSWORD`를 설정하지 않으면 사이트가 잠긴 채로 열리지 않습니다.

> ⚠️ 프로젝트 경로에 한글(`김연지`)이 있으면 Next.js 네이티브 컴파일러(SWC)가 크래시합니다.
> 그래서 이 프로젝트는 영문 경로 `C:\dev\portfolio`에 둡니다.

## 구조

```
app/
  (site)/              로그인 후 화면 (헤더 포함 레이아웃)
    page.tsx           홈: 한 줄 소개 + 프로젝트 카드
    projects/[slug]/   프로젝트 상세 (MDX 본문)
    about/             소개·경력·스킬·서브 프로젝트
  login/               비밀번호 입력 화면 + Server Action
  globals.css          Tailwind 엔트리 (폰트 → 공통 토큰 → 사이트 토큰 → base 순서)
  styles/tokens/site.css  이 사이트 전용 토큰 (공통 토큰 덮어쓰기·추가)
tailwind/              사내 공통 Tailwind preset 복사본 (테마·플러그인·토큰 CSS)
tailwind.config.js     preset 적용 + 사이트 전용 값(theme.extend)
postcss.config.js      tailwindcss + autoprefixer
content/
  projects/*.mdx       프로젝트 본문 (요약 · 결과 · 문제 및 설계 과정)
  images/              대외비 성격 이미지 (public/에 두지 않음)
lib/
  projects.ts          프로젝트 목록·메타데이터
  auth.ts              인증 쿠키 로직
proxy.ts               비밀번호 보호 (Next 16에서 middleware.ts → proxy.ts로 이름 변경)
mdx-components.tsx     MDX 요소 스타일
```

## Tailwind 사용 규칙 (사내 preset 기준)

- spacing은 px 단위: `p-16` = 16px, `gap-24` = 24px
- 색은 semantic 토큰 사용: `bg-primary`, `text-muted-foreground`, `border-border` 등 (Tailwind 기본 팔레트 `bg-blue-500` 등은 없음)
- 텍스트는 Figma Text Style 유틸리티 사용: `font-heading-1~6`, `font-body-{xs~5xl}-{regular|medium|semibold|bold}`
- v3는 모르는 클래스를 에러 없이 버리므로, 새 클래스를 쓰면 빌드 CSS에 생성됐는지 확인

## 보안

- 비밀번호는 환경변수 `PORTFOLIO_PASSWORD`로만 관리 (Vercel 프로젝트 설정에도 등록)
- 쿠키에는 비밀번호 원문이 아닌 해시값 저장
- 모든 페이지 `noindex, nofollow` 메타 + `X-Robots-Tag` 헤더 + `robots.txt` 전체 차단
