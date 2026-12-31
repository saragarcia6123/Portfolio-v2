import { useRef, useState } from "react";
import type { Skill } from "../../data/skills";
import { SkillList } from "../ui/SkillList";

export default function SkillsCard({ title, skills }: { title: string; skills: Skill[] }) {
  const [selected, setSelected] = useState<string[]>([]);
  const [all, setAll] = useState<boolean>(false);
  const toggleRef = useRef<HTMLParagraphElement>(null);
  const toggleText = ["more...", "less..."];

  function filteredSkills(): Skill[] {
    if (selected.length === 0) {
      if (all) {
        return skills;
      }
      return skills.filter((skill: Skill) => skill.main);
    }

    const matches: Skill[] = [];

    selected.forEach((group: string) => {
      skills.forEach((skill: Skill) => {
        if (skill.groups.includes(group)) {
          matches.push(skill);
        }
      });
    });

    return [...new Set(matches)];
  }

  function toggleAll() {
    setAll((prev) => !prev);
    if (toggleRef.current) {
      toggleRef.current.innerText = toggleText[all ? 0 : 1];
    }
  }

  return (
    <div className="card-section">
      <h3 className="text-xl tracking-widest text-center uppercase">
        {title}
      </h3>
      <div className="p-4">
        <SkillList skills={filteredSkills()} />
        {selected.length === 0 ? (
          <p
            ref={toggleRef}
            onClick={() => toggleAll()}
            className="hover:underline hover:cursor-pointer hidden"
          >
            {toggleText[0]}
          </p>
        ) : (
          <p
            onClick={() => setSelected([])}
            className="hover:underline hover:cursor-pointer"
          >
            Clear
          </p>
        )}
      </div>
    </div>
  );
}
