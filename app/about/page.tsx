import { Heart, ListChecks, MessageCircle } from "lucide-react";
import { DayBento, FeatureCards, PageIntro, SectionHeading } from "../sections";
import { ContactBand } from "../site-chrome";
import { pageMetadata } from "../site";

export const metadata = pageMetadata("/about", "About Our North County Pet Sitting", "Get to know Flooferville Pet Vacations and our routine-first approach to pet sitting in North County San Diego.");

const priorities = [
  { title: "Keep their favorite things", text: "The same breakfast bowl, a favorite toy, or a quiet corner can make an unfamiliar day feel like their own.", Icon: Heart, tag: "Comfort" },
  { title: "Plan around the details", text: "Tell us what a regular day looks like, what your pet avoids, and anything we should talk through before care begins.", Icon: ListChecks, tag: "Routine" },
  { title: "Agree on what comes next", text: "We talk through the dates, the care plan, and how you prefer to stay in touch before you make plans around us.", Icon: MessageCircle, tag: "Clarity" },
];

export default function About() {
  return (
    <>
      <PageIntro label="About Flooferville" title="Good care starts with getting to know them" description="Flooferville Pet Vacations is a pet sitting service for North County San Diego. Our approach starts with a simple question: what makes your pet feel like themselves?" portraits={2} />
      <section className="section services-section" aria-labelledby="approach-title">
        <div className="container">
          <SectionHeading id="approach-title" title="Keep the good parts of their day" kicker="Our approach." />
          <FeatureCards items={priorities} />
        </div>
      </section>
      <section className="section day-section" aria-labelledby="day-title">
        <div className="container">
          <SectionHeading id="day-title" title="A day in Flooferville" kicker="Built around them." />
          <DayBento />
        </div>
      </section>
      <ContactBand />
    </>
  );
}