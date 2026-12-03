import type { Skill } from "@/lib/skills";
import { SkillIcon } from "./SkillIcon";

// 스킬 칩 한 개: [원형 아이콘 타일] + 이름
export function SkillChip({ skill }: { skill: Skill }) {
  const hasIcon = Boolean(skill.logo || skill.icon || skill.monogram);

  return (
    <li className="inline-flex items-center gap-8 rounded-full border border-constant-base-400 bg-background py-4 pl-4 pr-12 font-body-md-medium">
      {/* 아이콘 없는 역량 칩은 왼쪽 여백만 맞춘다 */}
      {hasIcon ? (
        <SkillIcon skill={skill} />
      ) : (
        <span aria-hidden className="w-4" />
      )}
      {skill.name}
    </li>
  );
}
