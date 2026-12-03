import { SiteHeader } from "@/components/SiteHeader";

// 로그인 이후 화면 공통 레이아웃. 본문 폭은 각 페이지가 PageContainer로 정한다.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">{children}</main>
    </>
  );
}
