import type { Section } from "../../data/config";
import type { TypeSocialLink } from "../../data/socials";
import PageNav from "./PageNav";
import SocialsTop from "../sections/SocialsTop";

export default function Sidebar({ socials, sections }: { socials: TypeSocialLink[]; sections: Section[] }) {
  return (
    <div className="fixed left-0 top-0 flex flex-col h-[100vh] p-8 justify-between items-end border-r-1 border-[var(--primary)]">
      <div className="h-64 w-full">
        <PageNav sidebar={true} sections={sections} />
      </div>
      <SocialsTop socials={socials} />
    </div>
  );
}
