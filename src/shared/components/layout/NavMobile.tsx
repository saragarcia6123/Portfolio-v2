import type { Section } from "../../data/config";
import { createElement } from "react";

export default function NavMobile({ sections, selected }: { sections: Section[]; selected: string }) {
  return (
    <div className="fixed z-100 top-4 left-1/2 transform -translate-x-1/2 md:hidden flex gap-2 justify-center bg-gray-800/70 px-4 py-2">
      {sections.map((section) => (
        <SectionIcon
          key={`section-tag-${section.name}`}
          section={section}
          selected={selected === section.name}
        />
      ))}
      <hr className="border-emerald-50/50" />
    </div>
  );
}

function SectionIcon({ section, selected }: { section: Section; selected: boolean }) {
  return (
    <a
      href={`#${section.name.toLowerCase()}`}
      className="transition-all duration-100 ease-linear"
    >
      <h3
        className={`px-2 tracking-[.2em] text-xl flex justify-end hover:text-[var(--secondary)]/75 ${
          selected ? "text-[var(--secondary)]/75" : "text-[var(--tertiary)]/50"
        } transition-colors duration-200 ease-linear`}
      >
        <div>{createElement(section.icon)}</div>
      </h3>
    </a>
  );
}
