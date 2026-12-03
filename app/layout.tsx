import type { Metadata } from "next";
import "./globals.css";
// animations.css는 `@tailwind utilities`보다 뒤에 와야 reduced-motion 무력화가 이긴다.
import "../tailwind/styles/utilities/animations.css";

export const metadata: Metadata = {
  title: {
    default: "김연지 포트폴리오",
    template: "%s | 김연지 포트폴리오",
  },
  description: "UI/UX 디자인 포트폴리오",
  // 모든 페이지 검색 엔진 수집 차단
  robots: { index: false, follow: false, nocache: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}
