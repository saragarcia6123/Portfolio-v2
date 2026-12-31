import type { Project } from "../../data/projects";
import type { Skill } from "../../data/skills";
import { SkillBadge } from "../ui/SkillBadge";
import { FaGithub } from "react-icons/fa";
import ImageGrid from "../ui/ImageGrid";

interface ProjectsProps {
  projects: Project[];
  /** Used to look up the icon for each skill named in a project. */
  skills: Skill[];
}

export default function Projects({ projects, skills }: ProjectsProps) {
  return (
    <div className="card-section">
      {projects.map((project: Project) => (
        <ProjectCard key={`${project.id}-card`} project={project} skills={skills} />
      ))}
    </div>
  );
}

function ProjectCard({ project, skills }: { project: Project; skills: Skill[] }) {
  return (
    <div className="card">
      <h2 className="text-2xl tracking-wider">{project.title.toUpperCase()}</h2>
      <p className="text-lg">{project.description}</p>
      <ProjectSkills project={project} skills={skills} />
      <ImageGrid images={project.images} project_id={project.id} />
      <div className="w-full flex justify-center mt-8 mb-4">
        <ProjectLinks project={project} />
      </div>
    </div>
  );
}

function ProjectSkills({ project, skills }: { project: Project; skills: Skill[] }) {
  return (
    <div className="flex flex-col gap-4 text-sm my-4">
      <div className="flex gap-2 flex-wrap">
        {project.skills.map((name) => (
          <SkillBadge
            key={`${project.id}-${name}-badge`}
            name={name}
            icon={skills.find((skill: Skill) => skill.name === name)?.icon}
          />
        ))}
      </div>
    </div>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex gap-4 md:text-xl text-nowrap">
      {project.liveLink && <LiveLink link={project.liveLink} />}
      {project.repoLink && <RepoLink link={project.repoLink} />}
    </div>
  );
}

function LiveLink({ link }: { link: string }) {
  return (
    <a className="badge link-badge" href={link} target="_blank">
      <span className="relative flex items-center">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-200 opacity-75"></span>
        <span className="relative inline-flex h-3 w-3 rounded-full bg-green-300"></span>
      </span>
      <span>Live Site</span>
    </a>
  );
}

function RepoLink({ link }: { link: string }) {
  return (
    <a className="badge link-badge" href={link} target="_blank">
      <span className="relative flex items-center">
        <FaGithub />
      </span>
      Source Code
    </a>
  );
}
