import { Faq, InstagramSection, PageIntro, SectionHeading, ServiceGrid } from "../sections";
import { ContactBand } from "../site-chrome";
import { pageMetadata } from "../site";

export const metadata = pageMetadata("/services", "Dog & Cat Sitting in North County San Diego", "Explore dog sitting, cat sitting, and drop-in pet visits in North County San Diego, California.");

export default function Services() {
  return (
    <>
      <PageIntro label="Pet care services" title="A little company goes a long way" description="Pet sitting for dogs and cats in North County San Diego, planned around their regular meals, walks, play, and downtime." />
      <section className="section services-section" aria-labelledby="care-title">
        <div className="container">
          <SectionHeading id="care-title" title="Find their kind of care" kicker="Three ways we help." />
          <ServiceGrid details />
        </div>
      </section>
      <InstagramSection />
      <Faq />
      <ContactBand />
    </>
  );
}