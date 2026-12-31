import Footer from "../shared/components/layout/Footer";
import InfoCard from "../shared/components/sections/InfoCard";
import SocialBadge from "../shared/components/ui/SocialBadge";
import SocialsTop from "../shared/components/sections/SocialsTop";
import { linktree_socials, page_links } from "../shared/data/socials";

export default function Linktree() {
    return (
        <div className="flex flex-col min-h-[100vh] items-center justify-center gap-4 text-center p-4">

            <InfoCard tagline="" location="Lancaster, UK" />
            <hr className="my-4 w-[30rem] border-t-2 border-gray-300 dark:border-gray-700" />


            <div className="flex flex-col w-[30rem] gap-4 items-center text-center">

                <SocialsTop socials={linktree_socials} />
            </div>

            <br className="my-2" />

            <p className="">My other sites.</p>
            <div className="flex flex-col w-[30rem] gap-4 items-center text-center">
                {page_links.map((link) => (
                    <SocialBadge
                        key={link.name}
                        social={link}
                    />
                ))}
            </div>

            <Footer />
        </div>
    );
}