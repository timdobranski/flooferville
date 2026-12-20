import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { AreaMap } from "../area-map";
import { Doodles, Faq, PageIntro } from "../sections";
import { ContactBand } from "../site-chrome";
import { inquiryHref, pageMetadata } from "../site";

export const metadata = pageMetadata("/service-area", "North County San Diego Pet Sitting Service Area", "Ask about pet sitting in Carlsbad, Encinitas, Oceanside, Vista, San Marcos, Escondido, and other North County San Diego communities.");

export default function ServiceArea() {
  return (
    <>
      <PageIntro label="Service area" title="Pet sitting in North County San Diego" description="From coastal neighborhoods to communities farther inland, tell us where your pet is and what kind of care you're looking for." portraits={3} />
      <section className="section area-section has-doodles" aria-labelledby="area-title">
        <Doodles />
        <div className="container area-grid">
          <div className="area-copy" data-reveal>
            <p className="kicker">North County, California</p>
            <h2 id="area-title">Coast to inland</h2>
            <p>Asking about care in one of these communities or nearby? Share your city or ZIP code and travel dates. Coverage depends on the address and our availability.</p>
            <Link className="button button-primary" href={inquiryHref}>Ask about your neighborhood <ArrowUpRight size={18} /></Link>
          </div>
          <AreaMap />
        </div>
      </section>
      <Faq />
      <ContactBand />
    </>
  );
}