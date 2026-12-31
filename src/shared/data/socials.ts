import type { IconType } from "react-icons";
import { FaFile, FaGithub, FaLinkedin, FaCode } from "react-icons/fa";
import { FaEnvelope, FaShield } from "react-icons/fa6";
import { SiHackthebox, SiTryhackme } from "react-icons/si";
import { getSubdomain } from "../utils/subdomain";

export type TypeSocialLink = {
  name: string;
  url: string;
  icon: IconType,
  dev: boolean,
  cyber: boolean,
  linktree: boolean
};

const emailSub = getSubdomain() === null ? "hello" : getSubdomain();
export const email = `${emailSub}@saragarcia.uk`;

export const social_links: TypeSocialLink[] = [
  {
    name: "GitHub",
    url: "https://github.com/saragarcia6123",
    icon: FaGithub,
    dev: true,
    cyber: false,
    linktree: true
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/saragarcia6123",
    icon: FaLinkedin,
    dev: true,
    cyber: true,
    linktree: true
  },
  {
    name: "THM",
    url: "https://tryhackme.com/p/saragarcia6123",
    icon: SiTryhackme,
    dev: false,
    cyber: true,
    linktree: false
  },
  {
    name: "HTB",
    url: "https://profile.hackthebox.com/profile/01a0b1ff-d10c-71ea-b61b-e4da1a54bf0e",
    icon: SiHackthebox,
    dev: false,
    cyber: true,
    linktree: false
  },
  {
    name: "Resume",
    url: "https://drive.proton.me/urls/FMYHA86YY0#09TfNrTfVE9a",
    icon: FaFile,
    dev: true,
    cyber: true,
    linktree: false
  },
  {
    name: "Email",
    url: `mailto:${email}`,
    icon: FaEnvelope,
    dev: false,
    cyber: false,
    linktree: false
  },
];

const getSubdomainURL = (subdomain: string): string => `http${window.location.protocol === "https:" ? "s" : ""}://${subdomain}.${window.location.hostname}:${window.location.port}`;

export const page_links: TypeSocialLink[] = [
  {
    name: "Dev Portfolio",
    url: getSubdomainURL("dev"),
    icon: FaCode,
    dev: false,
    cyber: false,
    linktree: true
  },
  {
    name: "Cyber Portfolio",
    url: getSubdomainURL("cyber"),
    icon: FaShield,
    dev: false,
    cyber: false,
    linktree: true
  }
];

export const dev_socials = social_links.filter((link) => link.dev);
export const cyber_socials = social_links.filter((link) => link.cyber);
export const linktree_socials = social_links.filter((link) => link.linktree);
