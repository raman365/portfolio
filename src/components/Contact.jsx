import React, { useState } from "react";
import { CONTACT, CV } from "../data/site";

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: open the visitor's email app instead.
      window.location.href = `mailto:${CONTACT.email}`;
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-ink py-20 text-white lg:py-28"
    >
      <div className="shell">
        <h2 id="contact-heading" className="section-title max-w-4xl">
          Let&apos;s build something people remember.
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
          Hiring for a permanent or contract role, or need a freelance
          developer? I&apos;d like to hear about it.
        </p>

        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a
            href={`mailto:${CONTACT.email}`}
            className="link break-all text-[clamp(1.25rem,3.6vw,2.5rem)] font-semibold text-amber"
          >
            {CONTACT.email}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="btn border-2 border-white/40 hover:border-white"
          >
            <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
          </button>
        </div>

        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-lg font-medium">
          <li>
            <a className="link" href={`tel:${CONTACT.phone}`}>{CONTACT.phoneDisplay}</a>
          </li>
          <li>
            <a className="link" href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a className="link" href={CONTACT.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </li>
          {CV.available && (
            <li>
              <a className="link" href={CV.href} download={CV.fileName}>Download CV</a>
            </li>
          )}
          {/* Optional: set CONTACT.calendly in src/data/site.js to enable. */}
          {CONTACT.calendly && (
            <li>
              <a className="link" href={CONTACT.calendly} target="_blank" rel="noopener noreferrer">
                Book a call
              </a>
            </li>
          )}
        </ul>
      </div>
    </section>
  );
};

export default Contact;
