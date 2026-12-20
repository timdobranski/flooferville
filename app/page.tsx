import { ArrowUpRight, CalendarDays, ChevronDown, ClipboardList, HeartHandshake } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { AreaMap } from "./area-map";
import { DayBento, Doodles, Faq, InstagramSection, SectionHeading, ServiceGrid, Timeline } from "./sections";
import { ContactBand } from "./site-chrome";
import { brand, inquiryHref, pageMetadata, region, siteUrl } from "./site";

export const metadata = pageMetadata("/", "North County San Diego Pet Sitting", "Dog sitting, cat sitting, and drop-in visits across North County San Diego. Plan personalized pet care with Flooferville Pet Vacations.");

const steps = [
  { title: "Share your plans", text: "Send your dates, neighborhood, and a little about your pets.", Icon: CalendarDays },
  { title: "Talk through their routine", text: "Cover meals, walks, and the little things that make them comfortable.", Icon: ClipboardList },
  { title: "Confirm their care", text: "Agree on availability, timing, and the details before you head out.", Icon: HeartHandshake },
];

const localService = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: `${region} Pet Sitting`,
  serviceType: ["Dog sitting", "Cat sitting", "Drop-in pet visits"],
  areaServed: { "@type": "Place", name: `${region}, California` },
  provider: { "@type": "Organization", name: brand, ...(siteUrl && { url: siteUrl.href, logo: new URL("/logo.svg", siteUrl).href }) },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localService).replace(/</g, "\\u003c") }} />
      <section className="hero" aria-labelledby="home-title">
        <picture className="hero-picture">
          <source media="(max-width: 700px)" srcSet="/hero-bg-mobile.webp" />
          <Image src="/hero-bg.webp" alt="A group of dogs sitting together on a sunny lawn" fill unoptimized loading="eager" fetchPriority="high" />
        </picture>
        <div className="container hero-content">
          <h1 id="home-title">
            <span className="hero-line"><span>Their vacation</span></span>
            <span className="hero-line"><span>starts with yours</span></span>
          </h1>
          <p className="hero-subtitle">In-home pet sitting for dogs and cats across North County San Diego.</p>
          <div className="actions hero-actions">
            <Link className="button button-primary" href={inquiryHref}>Plan their stay <ArrowUpRight size={19} /></Link>
            <Link className="button button-glass" href="/services">Explore services</Link>
          </div>
        </div>
        <a className="hero-scroll" href="#services" aria-label="Scroll to services"><ChevronDown size={22} /></a>
      </section>
      <section className="section services-section has-doodles" id="services" aria-labelledby="services-title">
        <Doodles />
        <div className="container">
          <SectionHeading id="services-title" title="Care they can settle into" kicker="Pet sitting, their way." intro="Some pets want a long walk. Some want you to refill the bowl and look away. We start with what feels right for yours." />
          <ServiceGrid />
        </div>
      </section>
      <section className="section day-section" aria-labelledby="day-title">
        <div className="container">
          <SectionHeading id="day-title" title="A day in Flooferville" kicker="Built around them." />
          <DayBento />
        </div>
      </section>
      <section className="section steps-section" aria-labelledby="steps-title">
        <div className="container">
          <SectionHeading id="steps-title" title="From first hello to goodbye" kicker="How it works." />
          <Timeline items={steps} />
        </div>
      </section>
      <section className="section area-section has-doodles" aria-labelledby="area-title">
        <Doodles />
        <div className="container area-grid">
          <div className="area-copy" data-reveal>
            <p className="kicker">Around the neighborhood</p>
            <h2 id="area-title">At home in North County</h2>
            <p>From the coast to inland communities, we focus on pet sitting in North County San Diego. Share your ZIP code to check coverage and availability.</p>
            <Link className="button button-primary" href="/service-area">See the service area <ArrowUpRight size={18} /></Link>
          </div>
          <AreaMap />
        </div>
      </section>
      <InstagramSection />
      <Faq />
      <ContactBand />
    </>
  );
}