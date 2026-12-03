import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { badgeVariants, type BadgeVariantProps } from "./variants";

/*
 * 상태 · 분류 배지 — 사내 UI 라이브러리 Vue Badge(packages/ui/vue/src/components/badge/Badge.vue)를
 * React로 옮긴 것. props와 기본값은 원본과 같다.
 *
 *   <Badge color="blue" type="soft" size="sm">필수</Badge>
 *   <Badge color="red" type="outline" emphasize icon={<IconAlert />}>오류</Badge>
 *
 * - color: gray · blue · cyan · green · indigo · orange · pink · purple · red · teal · yellow (기본 gray)
 * - type: surface · outline · soft · solid (기본 solid), emphasize 기본 false
 * - size: sm · md · lg (기본 md), rounded: default · full
 * - icon은 글자 앞에 놓인다 (원본의 #icon 슬롯)
 * - as로 태그를 바꿀 수 있다 (기본 span)
 */
type BadgeProps = Omit<HTMLAttributes<HTMLElement>, "color"> & {
  color?: NonNullable<BadgeVariantProps["color"]>;
  type?: NonNullable<BadgeVariantProps["type"]>;
  emphasize?: boolean;
  size?: NonNullable<BadgeVariantProps["size"]>;
  rounded?: NonNullable<BadgeVariantProps["rounded"]>;
  icon?: ReactNode;
  as?: ElementType;
};

export function Badge({
  color = "gray",
  type = "solid",
  emphasize = false,
  size = "md",
  rounded = "default",
  icon,
  as: Component = "span",
  className,
  children,
  ...rest
}: BadgeProps) {
  return (
    <Component
      data-slot="badge"
      data-color={color}
      data-type={type}
      className={[badgeVariants({ color, type, emphasize, size, rounded }), className]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      {icon}
      {children}
    </Component>
  );
}
