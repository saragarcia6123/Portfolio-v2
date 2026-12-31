import type { Skill } from "../../data/skills";
import { SkillBadge } from "./SkillBadge";

export function SkillList({ skills }: { skills: Skill[] }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 justify-center">
      {skills.map((skill: Skill) => (
        <SkillBadge key={skill.name} name={skill.name} icon={skill.icon} />
      ))}
    </div>
  );
}
