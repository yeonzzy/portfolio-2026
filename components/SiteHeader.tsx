import Link from "next/link";

export function SiteHeader() {
  return (
    // 높이 h-64는 홈 슬라이드(HomeSlider의 HEADER_HEIGHT)와 맞물려 있다.
    <header className="sticky top-0 z-20 h-64 bg-background/90 backdrop-blur">
      <nav className="mx-auto flex h-full max-w-1024 items-center justify-between px-24">
        <Link href="/" className="font-body-lg-semibold">
          김연지
        </Link>
        <div className="flex gap-24 font-body-md-medium text-muted-foreground">
          <Link href="/" className="hover:text-foreground">
            Projects
          </Link>
          <Link href="/about" className="hover:text-foreground">
            About
          </Link>
        </div>
      </nav>
    </header>
  );
}
