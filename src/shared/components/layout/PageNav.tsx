import { useState, useEffect } from "react";
import NavDesktop from "./NavDesktop";
import type { Section } from "../../data/config";
import NavMobile from "./NavMobile";

export default function PageNav({ sidebar, sections }: { sidebar: boolean; sections: Section[] }) {
  const [selectedSection, setSelectedSection] = useState(sections[0]?.name);

  useEffect(() => {
    const handleScroll = () => {
      const positions = sections.map(({ name }) => {
        const element = document.getElementById(name);
        return {
          name,
          top: element?.offsetTop || 0,
          height: element?.offsetHeight || 0,
        };
      });

      const currentSection = positions.find((section) => {
        const leeway = 200;
        const scrollTop = window.pageYOffset;
        return (
          scrollTop >= section.top - leeway &&
          scrollTop + leeway < section.top + section.height
        );
      });

      if (currentSection) {
        setSelectedSection(currentSection.name);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sections]);

  if (sections.length === 0) return null;

  return (
    <>
      {sidebar ? (
        <NavDesktop sections={sections} selected={selectedSection} />
      ) : (
        <NavMobile sections={sections} selected={selectedSection} />
      )}
    </>
  );
}
