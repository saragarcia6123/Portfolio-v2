import type { IconType } from "react-icons";

export type Skill = {
  name: string;
  icon: IconType;
  groups: string[];
  category: string;
  main: boolean;
};
