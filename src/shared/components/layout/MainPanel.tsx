import type { PageLayoutProps } from "./PageLayout";
import SocialsBottom from "../sections/SocialsBottom";
import SocialsTop from "../sections/SocialsTop";

export default function MainPanel({ socials, header, about, children }: Omit<PageLayoutProps, "sections">) {
  return (
    <div className="flex flex-col gap-8 md:gap-16 md:ml-64 pb-8 max-w-[1100px]">
      <div id={"about"} className="flex flex-col gap-8">
        {header}
        <div className="md:hidden mb-8">
          <SocialsTop socials={socials} />
        </div>
        {about}
      </div>
      {children}
      <SocialsBottom socials={socials} />
    </div>
  );
}
