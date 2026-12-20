"use client";

import { ArrowUpRight } from "lucide-react";
import { useState, useSyncExternalStore, type FormEvent } from "react";

const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

export function InquiryForm() {
  const ready = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);
  const [feedback, setFeedback] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback("This form isn't connected to email yet. Your inquiry was not sent or saved.");
  }

  return (
    <>
      <form className="inquiry-form" method="post" onSubmit={handleSubmit} aria-describedby="inquiry-note">
        <p id="inquiry-note" className="form-note">Email delivery is not active yet. The form does not send or store your information.</p>
        <fieldset disabled={!ready}>
          <div className="form-grid">
            <label>Your name <input name="name" autoComplete="name" required maxLength={100} /></label>
            <label>Email address <input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
            <label>City or ZIP code <input name="location" required maxLength={100} /></label>
            <label>Pet care needed
              <select name="service" required defaultValue="">
                <option value="" disabled>Select a service</option>
                <option value="dogs">Dog sitting</option>
                <option value="cats">Cat sitting</option>
                <option value="visits">Drop-in visits</option>
                <option value="other">Multiple services or not sure</option>
              </select>
            </label>
            <label className="form-wide">Dates <span>(optional)</span><input name="dates" placeholder="e.g. July 12-19" maxLength={100} /></label>
            <label className="form-wide">Tell us about your pets <textarea name="message" rows={5} required maxLength={2000} /></label>
          </div>
          <button className="button button-primary" type="submit">Check inquiry <ArrowUpRight size={18} /></button>
        </fieldset>
        <p className="form-feedback" role="status">{feedback}</p>
      </form>
      <noscript><p className="form-note">JavaScript is needed to preview the form. Email delivery is not active yet.</p></noscript>
    </>
  );
}