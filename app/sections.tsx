import { ArrowUpRight, Bone, Cat, Check, Dog, DoorOpen, PawPrint, Plus, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { InstagramIcon } from "./instagram-icon";
import { floofs, instagramHandle, instagramHref, questions, services } from "./site";

const serviceIcons = { dog: Dog, cat: Cat, door: DoorOpen };
const order = (index: number) => ({ "--i": index }) as CSSProperties;

export type Feature = { title: string; text: string; Icon: LucideIcon; tag?: string; id?: string; extra?: string; href?: string };

export function Doodles() {
  return (
    <div className="doodles" aria-hidden="true">
      <PawPrint className="doodle doodle-1" strokeWidth={1.1} />
      <Bone className="doodle doodle-2" strokeWidth={1.1} />
      <PawPrint className="doodle doodle-3" strokeWidth={1.1} />
      <Bone className="doodle doodle-4" strokeWidth={1.1} />
    </div>
  );
}

export function SectionHeading({ id, title, kicker, intro }: { id?: string; title: string; kicker: string; intro?: string }) {
  return (
    <div className="section-heading" data-reveal>
      <h2 id={id}>{title}</h2>
      <p className="kicker">{kicker}</p>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  );
}

export function FeatureCards({ items }: { items: readonly Feature[] }) {
  return (
    <div className="card-grid">
      {items.map(({ title, text, Icon, tag, id, extra, href }, index) => (
        <article className="feature-card" key={title} id={id} style={order(index)} data-reveal data-spotlight>
          {tag && <span className="card-tag">{tag}</span>}
          <span className="icon-ring"><Icon size={30} strokeWidth={1.6} /></span>
          <h3>{title}</h3>
          <p>{text}</p>
          {extra && <p>{extra}</p>}
          {href && <Link className="text-link" href={href}>Explore {title.toLowerCase()} <ArrowUpRight size={16} /></Link>}
        </article>
      ))}
    </div>
  );
}

export function ServiceGrid({ details = false }: { details?: boolean }) {
  const items = services.map(({ id, title, summary, detail, icon, tag }) => ({
    id: details ? id : undefined,
    title,
    text: summary,
    extra: details ? detail : undefined,
    Icon: serviceIcons[icon],
    tag,
    href: details ? undefined : `/services#${id}`,
  }));
  return <FeatureCards items={items} />;
}

export function Timeline({ items }: { items: readonly Feature[] }) {
  return (
    <ol className="timeline" data-reveal>
      {items.map(({ title, text, Icon }, index) => (
        <li key={title} style={order(index)}>
          <span className="timeline-node"><Icon size={24} strokeWidth={1.7} /><span className="timeline-step">{index + 1}</span></span>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ol>
  );
}

const sampleRoutine = ["7:30 Breakfast, half a scoop", "8:00 Loop around the block", "12:30 Fresh water and a sunny nap", "6:00 Dinner with meds", "9:00 Belly rubs, lights out"];

export function DayBento() {
  return (
    <div className="bento">
      <article className="bento-tile bento-plan" data-reveal data-spotlight>
        <p className="tile-label">Sample care plan</p>
        <h3>Their routine, kept</h3>
        <ul className="checklist">
          {sampleRoutine.map((item, index) => <li key={item} style={order(index)}><span className="check"><Check size={13} strokeWidth={3} /></span>{item}</li>)}
        </ul>
      </article>
      <article className="bento-tile bento-chat" style={order(1)} data-reveal data-spotlight>
        <p className="tile-label">Stay in the loop</p>
        <h3>Hear how it&apos;s going</h3>
        <div className="chat" aria-hidden="true">
          <p className="bubble bubble-out">How was her walk?</p>
          <p className="bubble bubble-in">Two laps of the park and a very long sniff break.</p>
          <p className="bubble bubble-in bubble-typing"><span /><span /><span /></p>
        </div>
        <p>Agree on how and when you&apos;d like to hear from us before you go.</p>
      </article>
      <figure className="bento-tile bento-photo" style={order(2)} data-reveal>
        <Image src={floofs[1].src} alt={floofs[1].alt} fill sizes="(max-width: 700px) 100vw, 360px" />
        <figcaption>Good days for good pets</figcaption>
      </figure>
      <article className="bento-tile bento-cats" style={order(3)} data-reveal data-spotlight>
        <span className="icon-ring"><Cat size={28} strokeWidth={1.6} /></span>
        <h3>Cats welcome</h3>
        <p>Quiet company, fresh bowls, and a clean litter box, on their terms.</p>
      </article>
      <Link className="bento-tile bento-local" href="/service-area" style={order(4)} data-reveal>
        <svg className="bento-waves" viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 30 Q25 14 50 30 T100 30 T150 30 T200 30" />
          <path d="M0 44 Q25 28 50 44 T100 44 T150 44 T200 44" />
        </svg>
        <h3>North County local</h3>
        <p>Coast to inland. Check your neighborhood <ArrowUpRight size={16} /></p>
      </Link>
    </div>
  );
}

export function InstagramSection() {
  return (
    <section className="section insta-section" aria-labelledby="insta-title">
      <div className="container insta-grid">
        <div className="insta-copy" data-reveal>
          <p className="kicker">Follow along</p>
          <h2 id="insta-title">Floofs on Instagram</h2>
          <p>Happy faces, sunny walks, and the occasional zoomie. Follow {instagramHandle} for the latest.</p>
          <a className="button button-primary" href={instagramHref} target="_blank" rel="noopener noreferrer"><InstagramIcon size={18} /> Follow on Instagram</a>
        </div>
        <a className="floof-fan" href={instagramHref} target="_blank" rel="noopener noreferrer" aria-label={`${instagramHandle} on Instagram`} data-reveal>
          {floofs.map(({ src }, index) => (
            <span className="floof-card" key={src} style={order(index)}>
              <Image src={src} alt="" width={240} height={240} sizes="240px" />
            </span>
          ))}
        </a>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="section faq-section" aria-labelledby="faq-title">
      <div className="container faq-grid">
        <div className="faq-intro" data-reveal>
          <p className="kicker">The details</p>
          <h2 id="faq-title">Good to know</h2>
        </div>
        <div className="faq-list">
          {questions.map(({ question, answer }, index) => (
            <details key={question} style={order(index)} data-reveal>
              <summary>{question} <span className="faq-toggle"><Plus size={18} /></span></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PageIntro({ label, title, description, portraits = 0 }: { label: string; title: string; description: string; portraits?: number }) {
  const trio = [0, 1, 2].map((offset) => floofs[(portraits + offset) % floofs.length]);
  return (
    <section className="page-intro">
      <Doodles />
      <div className="container page-intro-grid">
        <div className="page-intro-copy">
          <p className="kicker">{label}</p>
          <h1>{title}</h1>
          <p className="intro-description">{description}</p>
        </div>
        <div className="intro-floofs" aria-hidden="true">
          {trio.map(({ src }, index) => (
            <span className="intro-floof" key={src} style={order(index)}>
              <Image src={src} alt="" width={220} height={220} sizes="220px" loading="eager" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}