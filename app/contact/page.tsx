import { Mail, MessageSquareText, Phone } from "lucide-react";
import type { CSSProperties } from "react";
import { InstagramIcon } from "../instagram-icon";
import { PageIntro } from "../sections";
import { instagramHandle, instagramHref, pageMetadata, phone, phoneHref, smsHref } from "../site";
import { InquiryForm } from "./inquiry-form";

export const metadata = pageMetadata("/contact", "Contact & Pet Sitting Inquiries", "Ask Flooferville Pet Vacations about dates, availability, and dog or cat sitting in North County San Diego.");

export default function Contact() {
  return (
    <>
      <PageIntro label="Contact" title="Tell us about your floof" description="Let us know where you are, when you're going away, and what a good day looks like for your pet." portraits={4} />
      <section className="section contact-section">
        <div className="container contact-grid">
          <div className="contact-details" id="phone">
            <p className="kicker">Get in touch</p>
            <h2>Say hello</h2>
            <ul className="contact-tiles">
              <li className="contact-tile tile-call" data-reveal data-spotlight>
                <span className="icon-ring"><Phone size={22} /></span>
                <div><h3>Call</h3>{phone ? <a className="text-link" href={phoneHref}>{phone}</a> : <p>Phone number coming soon.</p>}</div>
              </li>
              <li className="contact-tile tile-text" style={{ "--i": 1 } as CSSProperties} data-reveal data-spotlight>
                <span className="icon-ring"><MessageSquareText size={22} /></span>
                <div><h3>Text</h3>{phone ? <a className="text-link" href={smsHref}>Send a text</a> : <p>Texting number coming soon.</p>}</div>
              </li>
              <li className="contact-tile tile-email" style={{ "--i": 2 } as CSSProperties} data-reveal data-spotlight>
                <span className="icon-ring"><Mail size={22} /></span>
                <div><h3>Email</h3><a className="text-link" href="#inquiry">Use the inquiry form</a></div>
              </li>
              <li className="contact-tile tile-insta" style={{ "--i": 3 } as CSSProperties} data-reveal data-spotlight>
                <span className="icon-ring"><InstagramIcon size={22} /></span>
                <div><h3>Instagram</h3><a className="text-link" href={instagramHref} target="_blank" rel="noopener noreferrer">{instagramHandle}</a></div>
              </li>
            </ul>
          </div>
          <div className="inquiry" id="inquiry" data-reveal>
            <h2>Pet sitting inquiry</h2>
            <InquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}