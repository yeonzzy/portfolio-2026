/*
 * 아이콘이 앞에 붙는 외부 링크. 새 탭으로 열고 primary 색상을 쓴다.
 * 아이콘 : Lucide의 Link2 (가로로 이어진 링크 모양)
 */
import { LuLink2 } from "react-icons/lu";

export function IconLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-4 align-middle text-primary underline underline-offset-4"
    >
      <LuLink2 aria-hidden className="size-16 shrink-0" />
      {children}
    </a>
  );
}
