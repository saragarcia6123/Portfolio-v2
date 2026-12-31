import {
  SiAmazonwebservices,
  SiAndroid,
  SiAndroidstudio,
  SiDocker,
  SiFastapi,
  SiGit,
  SiGnubash,
  SiGooglecloud,
  SiGraphql,
  SiJetpackcompose,
  SiKeras,
  SiKotlin,
  SiLinux,
  SiMongodb,
  SiPandas,
  SiPlotly,
  SiPostgresql,
  SiPython,
  SiPytorch,
  SiReact,
  SiRedis,
  SiScipy,
  SiStreamlit,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import type { Skill } from "./skills";
import { FaChartArea } from "react-icons/fa";
import { FaChartColumn } from "react-icons/fa6";
import { GiPalmTree, GiStrawberry } from "react-icons/gi";

export enum TechSectionEnum {
  FRONT = "Frontend",
  BACK = "Backend",
  DB = "Databases",
  DEVOPS = "DevOps",
  MOBILE = "Mobile Apps",
  DS = "Data Science",
  ML = "Machine Learning",
}

export enum TechCategoryEnum {
  LANG = "Programming Language",
  FRAMEWORK = "Framework",
  LIBRARY = "Library",
  BUILD = "Build Tool",
  PACK = "Package Manager",
  CICD = "CI/CD",
  DESIGN = "Design Tool",
  DB = "Database",
  OS = "Operating System",
  CLOUD = "Cloud Platform",
  SERVER = "Web Server",
  TEST = "Test tool",
  IDE = "Code IDE",
}

export const languages: Skill[] = [
  {
    name: "Python",
    icon: SiPython,
    groups: [TechSectionEnum.BACK, TechSectionEnum.DS, TechSectionEnum.ML],
    category: TechCategoryEnum.LANG,
    main: true,
  },
  {
    name: "Kotlin",
    icon: SiKotlin,
    groups: [TechSectionEnum.MOBILE],
    category: TechCategoryEnum.LANG,
    main: false,
  },
  {
    name: "Typescript",
    icon: SiTypescript,
    groups: [
      TechSectionEnum.FRONT,
      TechSectionEnum.BACK,
      TechSectionEnum.MOBILE,
    ],
    category: TechCategoryEnum.LANG,
    main: true,
  },
  {
    name: "Bash",
    icon: SiGnubash,
    groups: [TechSectionEnum.BACK, TechSectionEnum.DEVOPS],
    category: TechCategoryEnum.LANG,
    main: true,
  },
  {
    name: "GraphQL",
    icon: SiGraphql,
    groups: [TechSectionEnum.BACK],
    category: TechCategoryEnum.LANG,
    main: false,
  },
];

export const frameworks: Skill[] = [
  {
    name: "React",
    icon: SiReact,
    groups: [TechSectionEnum.FRONT],
    category: TechCategoryEnum.FRAMEWORK,
    main: false,
  },
  {
    name: "TailwindCSS",
    icon: SiTailwindcss,
    groups: [TechSectionEnum.FRONT],
    category: TechCategoryEnum.FRAMEWORK,
    main: false,
  },
  {
    name: "FastAPI",
    icon: SiFastapi,
    groups: [TechSectionEnum.BACK],
    category: TechCategoryEnum.FRAMEWORK,
    main: true,
  },
  {
    name: "Streamlit",
    icon: SiStreamlit,
    groups: [TechSectionEnum.DS, TechSectionEnum.ML, TechSectionEnum.FRONT],
    category: TechCategoryEnum.FRAMEWORK,
    main: false,
  },
  {
    name: "Android",
    icon: SiAndroid,
    groups: [TechSectionEnum.MOBILE],
    category: TechCategoryEnum.FRAMEWORK,
    main: false,
  },
  {
    name: "Jetpack Compose",
    icon: SiJetpackcompose,
    groups: [TechSectionEnum.MOBILE],
    category: TechCategoryEnum.FRAMEWORK,
    main: false,
  },
];

export const libraries: Skill[] = [
  {
    name: "Tanstack",
    icon: GiPalmTree,
    groups: [TechSectionEnum.FRONT],
    category: TechCategoryEnum.LIBRARY,
    main: false,
  },
  {
    name: "Strawberry",
    icon: GiStrawberry,
    groups: [TechSectionEnum.BACK],
    category: TechCategoryEnum.LIBRARY,
    main: false,
  },
  {
    name: "Pandas",
    icon: SiPandas,
    groups: [TechSectionEnum.DS],
    category: TechCategoryEnum.LIBRARY,
    main: false,
  },
  {
    name: "MatplotLib",
    icon: FaChartColumn,
    groups: [TechSectionEnum.DS],
    category: TechCategoryEnum.LIBRARY,
    main: false,
  },
  {
    name: "Plotly",
    icon: SiPlotly,
    groups: [TechSectionEnum.DS],
    category: TechCategoryEnum.LIBRARY,
    main: false,
  },
  {
    name: "Seaborn",
    icon: FaChartArea,
    groups: [TechSectionEnum.DS],
    category: TechCategoryEnum.LIBRARY,
    main: false,
  },
  {
    name: "Keras",
    icon: SiKeras,
    groups: [TechSectionEnum.ML],
    category: TechCategoryEnum.LIBRARY,
    main: false,
  },
  {
    name: "PyTorch",
    icon: SiPytorch,
    groups: [TechSectionEnum.ML],
    category: TechCategoryEnum.LIBRARY,
    main: false,
  },
  {
    name: "SciPy",
    icon: SiScipy,
    groups: [TechSectionEnum.ML],
    category: TechCategoryEnum.LIBRARY,
    main: false,
  },
];

export const databases: Skill[] = [
  {
    name: "PostgreSQL",
    icon: SiPostgresql,
    groups: [TechSectionEnum.DB],
    category: TechCategoryEnum.DB,
    main: true,
  },
  {
    name: "Supabase",
    icon: SiSupabase,
    groups: [TechSectionEnum.DB],
    category: TechCategoryEnum.DB,
    main: false,
  },
  {
    name: "MongoDB",
    icon: SiMongodb,
    groups: [TechSectionEnum.DB],
    category: TechCategoryEnum.DB,
    main: true,
  },
  {
    name: "Redis",
    icon: SiRedis,
    groups: [TechSectionEnum.DB],
    category: TechCategoryEnum.DB,
    main: true,
  },
];

export const tools: Skill[] = [
  {
    name: "Git",
    icon: SiGit,
    groups: [TechSectionEnum.DEVOPS],
    category: TechCategoryEnum.CICD,
    main: true,
  },
  {
    name: "Android Studio",
    icon: SiAndroidstudio,
    groups: [TechSectionEnum.MOBILE],
    category: TechCategoryEnum.IDE,
    main: false,
  },
  {
    name: "Docker",
    icon: SiDocker,
    groups: [TechSectionEnum.DEVOPS],
    category: TechCategoryEnum.CICD,
    main: true,
  },
  {
    name: "Linux",
    icon: SiLinux,
    groups: [TechSectionEnum.DEVOPS],
    category: TechCategoryEnum.OS,
    main: true,
  },
  {
    name: "Google Cloud",
    icon: SiGooglecloud,
    groups: [TechSectionEnum.DEVOPS],
    category: TechCategoryEnum.CLOUD,
    main: true,
  },
  {
    name: "AWS",
    icon: SiAmazonwebservices,
    groups: [TechSectionEnum.DEVOPS],
    category: TechCategoryEnum.CLOUD,
    main: true,
  },
];

export const technologies = [
  ...languages,
  ...frameworks,
  ...libraries,
  ...databases,
  ...tools,
];
