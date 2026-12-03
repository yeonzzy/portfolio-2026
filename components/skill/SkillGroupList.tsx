import type { SkillGroup } from "@/lib/skills";
import { SkillChip } from "./SkillChip";

// 분류별 스킬 목록: 분류 이름 아래에 칩을 나열한다
export function SkillGroupList({ groups }: { groups: SkillGroup[] }) {
  return (
    <div className="space-y-24">
      {groups.map((group) => (
        <div key={group.label} className="space-y-12">
          <h3 className="font-body-md-semibold text-muted-foreground">{group.label}</h3>
          <ul className="flex flex-wrap gap-8">
            {group.skills.map((skill) => (
              <SkillChip key={skill.name} skill={skill} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
