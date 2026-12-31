import InfoCard from "../../shared/components/sections/InfoCard";
import PageLayout from "../../shared/components/layout/PageLayout";
import PageSection from "../../shared/components/layout/PageSection";
import Projects from "../../shared/components/sections/Projects";
import SkillsCard from "../../shared/components/sections/SkillsCard";
import Timeline from "../../shared/components/sections/Timeline";
import { dev_sections } from "../../shared/data/config";
import { projects } from "../../shared/data/projects";
import { dev_socials } from "../../shared/data/socials";
import { technologies } from "../../shared/data/tech";
import { timeline } from "../../shared/data/timeline";

export default function Dev() {
  return (
    <PageLayout
      socials={dev_socials}
      sections={dev_sections}
      header={<InfoCard tagline="Computer Science Student" location="Lancaster University" />}
      about={<SkillsCard title="Tech Stack" skills={technologies} />}
    >
      <PageSection name="projects">
        <Projects projects={projects} skills={technologies} />
      </PageSection>
      <PageSection name="experience">
        <Timeline items={timeline.filter((item) => item.category === "Experience")} />
      </PageSection>
      <PageSection name="education">
        <Timeline items={timeline.filter((item) => item.category === "Education")} />
      </PageSection>
    </PageLayout>
  );
}
