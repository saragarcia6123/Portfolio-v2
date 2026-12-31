import type { ReactNode } from "react";
import type { Section } from "../../data/config";
import type { TypeSocialLink } from "../../data/socials";
import Footer from "./Footer";
import MainPanel from "./MainPanel";
import PageNav from "./PageNav";
import Sidebar from "./Sidebar";

export interface PageLayoutProps {
  socials: TypeSocialLink[];
  /** Navigation entries; each name should match the id of a section on the page. */
  sections?: Section[];
  /** Shown at the top of the page, above the mobile socials. */
  header?: ReactNode;
  /** Shown below the mobile socials, still within the "about" section. */
  about?: ReactNode;
  /** The rest of the page, usually a list of PageSection. */
  children?: ReactNode;
}

export default function PageLayout({ socials, sections = [], header, about, children }: PageLayoutProps) {
  return (
    <>
      {/* Show Sidebar only on md and up (desktop) */}
      <div className="hidden md:block">
        <Sidebar socials={socials} sections={sections} />
      </div>

      <div className="block md:hidden">
        <PageNav sidebar={false} sections={sections} />
      </div>

      <div className="flex flex-col justify-between min-h-[100vh] items-center">
        <MainPanel socials={socials} header={header} about={about}>
          {children}
        </MainPanel>
        <Footer />
      </div>
    </>
  );
}
