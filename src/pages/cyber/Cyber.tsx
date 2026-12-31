import InfoCard from "../../shared/components/sections/InfoCard";
import PageLayout from "../../shared/components/layout/PageLayout";
import { cyber_socials } from "../../shared/data/socials";

export default function Cyber() {
  return (
    <PageLayout
      socials={cyber_socials}
      header={<InfoCard tagline="Computer Science Student" location="Lancaster University" />}
    >
      <div className="card text-center">
        <h3 className="text-xl tracking-widest">COMING SOON</h3>
      </div>
    </PageLayout>
  );
}
