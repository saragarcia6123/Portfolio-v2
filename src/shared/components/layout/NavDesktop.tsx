import type { Section } from "../../data/config";
import { NavLink } from "../ui/NavLink";

export default function NavDesktop({ sections, selected }: { sections: Section[]; selected: string }) {
  return (
    <div className="md:flex hidden flex-col justify-center gap-8 h-full pl-4">
      {sections.map(({ name }) => (
        <NavLink
          name={name}
          key={`section-tag-${name}`}
          selected={selected === name}
        />
      ))}
      <hr className="badge" />
    </div>
  );
}
