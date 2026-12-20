import { Mail, MapPin, MessageSquareText, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BrandLink } from "./brand-link";
import { InstagramIcon } from "./instagram-icon";
import { getLogoMarkup } from "./logo-markup";
import { brand, inquiryHref, instagramHandle, instagramHref, navigation, phoneHref, region, smsHref } from "./site";

const contactMethods = [
  { key: "call", label: "Call", href: phoneHref, Icon: Phone },
  { key: "text", label: "Text", href: smsHref, Icon: MessageSquareText },
  { key: "email", label: "Email", href: inquiryHref, Icon: Mail },
] as const;

export function ContactPills({ className = "" }: { className?: string }) {
  return (
    <div className={`contact-pills ${className}`}>
      {contactMethods.map(({ key, label, href, Icon }) => {
        const content = <><span className="pill-icon"><Icon size={15} strokeWidth={2.2} /></span><span className="pill-label">{label}</span></>;
        return href.startsWith("/")
          ? <Link key={key} className={`pill pill-${key}`} href={href} aria-label={label}>{content}</Link>
          : <a key={key} className={`pill pill-${key}`} href={href} aria-label={label}>{content}</a>;
      })}
    </div>
  );
}

export function Header() {
  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container topbar-inner">
          <Link className="topbar-link" href="/service-area"><span className="topbar-icon"><MapPin size={13} /></span> Pet sitting across {region}</Link>
          <a className="topbar-link" href={instagramHref} target="_blank" rel="noopener noreferrer"><span className="topbar-icon topbar-icon-ig"><InstagramIcon size={13} /></span> {instagramHandle}</a>
        </div>
      </div>
      <div className="container header-inner">
        <BrandLink markup={getLogoMarkup()} label={`${brand} home`} />
        <nav className="header-nav" aria-label="Main navigation">
          {navigation.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <ContactPills className="header-pills" />
      </div>
    </header>
  );
}

export function ContactBand() {
  return (
    <section className="contact-band" aria-labelledby="contact-band-title">
      <div className="container">
        <div className="cta-card" data-reveal>
          <div className="cta-aurora" aria-hidden="true" />
          <div className="cta-copy">
            <p className="kicker kicker-light">Tell us about your pet</p>
            <h2 id="contact-band-title">Got a trip coming up?</h2>
            <p>Call, text, or email with your dates and neighborhood, and we&apos;ll talk through what a great stay looks like for your pet.</p>
          </div>
          <ContactPills className="cta-pills" />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link className="footer-logo" href="/"><Image src="/logo.svg" width={2062} height={614} alt={brand} unoptimized /></Link>
          <p>In-home pet sitting and drop-in visits for dogs and cats across {region}, California.</p>
        </div>
        <nav className="footer-col" aria-label="Footer navigation">
          <h2>Explore</h2>
          <ul>{navigation.map(({ href, label }) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
        </nav>
        <div className="footer-col">
          <h2>Get in touch</h2>
          <ul>
            <li><a href={phoneHref}><Phone size={15} /> Call</a></li>
            <li><a href={smsHref}><MessageSquareText size={15} /> Text</a></li>
            <li><Link href={inquiryHref}><Mail size={15} /> Email</Link></li>
            <li><a href={instagramHref} target="_blank" rel="noopener noreferrer"><InstagramIcon size={15} /> Instagram</a></li>
          </ul>
        </div>
      </div>
      <p className="footer-wordmark" aria-hidden="true">Flooferville</p>
      <div className="container footer-bottom">
        <p>&copy; {brand}</p>
        <p>{region}, California</p>
      </div>
    </footer>
  );
}