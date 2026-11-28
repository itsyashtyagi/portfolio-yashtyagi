import { useState } from "react";
import { motion } from "framer-motion";
import {
  MailIcon,
  WhatsAppIcon,
  LinkedinIcon,
  GithubIcon,
  ArrowRightIcon,
  ZapIcon,
} from "@/components/common/Icons";

const PROJECT_TYPES = [
  "Next.js / React Website",
  "Flutter Mobile App (iOS & Android)",
  "Full Web + Mobile MVP",
  "UI Redesign & Performance",
];

const TIMELINES = ["ASAP (1–2 Weeks)", "Within 1 Month", "Flexible"];

export function Contact({ name, phone, links, availability }) {
  const [selectedType, setSelectedType] = useState(PROJECT_TYPES[0]);
  const [selectedTimeline, setSelectedTimeline] = useState(TIMELINES[0]);

  const firstName = name ? name.split(" ")[0] : "Yash";
  const inquiryBody = `Hi ${firstName}, I'd like to discuss a project:
- Type: ${selectedType}
- Target Timeline: ${selectedTimeline}
Let's connect for scope and estimate!`;

  const encodedBody = encodeURIComponent(inquiryBody);

  const whatsappHref = links?.whatsapp
    ? `${links.whatsapp}?text=${encodedBody}`
    : null;

  const emailHref = links?.gmail
    ? `${links.gmail}?subject=${encodeURIComponent(`Project Inquiry: ${selectedType}`)}&body=${encodedBody}`
    : null;

  return (
    <section id="contact" className="section-container contact-section">
      <motion.div
        className="contact-card-kr"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
      >
        {/* <div className="section-kicker">
          <span className="kicker-badge">05</span>
          <span className="kicker-sep">/</span>
          <span className="kicker-label">Let&apos;s Connect</span>
        </div> */}

        <h2 className="contact-title-kr">
          Have an idea for a product? <span>Let&apos;s build it.</span>
        </h2>
        <p className="contact-desc-kr">
          Pick your scope below and get in touch directly.{" "}
          <strong className="contact-highlight-text">
            {availability?.responseTime || "Replies within 2 hrs"}
          </strong>{" "}
          — {availability?.timezone || "worldwide client overlap"}.
        </p>

        {/* Interactive Scope Builder */}
        <div className="inquiry-builder-kr">
          <div className="inquiry-group-kr">
            <span className="inquiry-label-kr">
              1. What are we building?
            </span>
            <div className="inquiry-chips-kr">
              {PROJECT_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  className={`inquiry-chip-kr ${selectedType === type ? "active" : ""}`}
                  onClick={() => setSelectedType(type)}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="inquiry-group-kr">
            <span className="inquiry-label-kr">
              2. Target timeline
            </span>
            <div className="inquiry-chips-kr">
              {TIMELINES.map((tl) => (
                <button
                  key={tl}
                  type="button"
                  className={`inquiry-chip-kr ${selectedTimeline === tl ? "active" : ""}`}
                  onClick={() => setSelectedTimeline(tl)}
                >
                  {tl}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="contact-actions-kr">
          {whatsappHref && (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="btn-kr-primary"
            >
              <WhatsAppIcon size={18} color="#ffffff" />
              <span>Chat on WhatsApp</span>
              <ArrowRightIcon size={15} />
            </a>
          )}

          {emailHref && (
            <a href={emailHref} className="btn-kr-outline">
              <MailIcon size={18} />
              <span>Send Email Scope</span>
            </a>
          )}
        </div>

        {/* Direct Links & Badges */}
        <div className="contact-footer-links-kr">
          <div className="contact-pill-feature">
            <ZapIcon size={14} />
            <span>Free 20-min Architecture &amp; Estimate Call</span>
          </div>

          {phone && (
            <div className="contact-pill-item">
              <span className="contact-pill-dim">Direct:</span>
              <a href={`tel:${phone.replace(/\s+/g, "")}`} className="contact-pill-val">
                {phone}
              </a>
            </div>
          )}

          {links?.linkedin && (
            <a
              href={links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="contact-pill-link"
            >
              <LinkedinIcon size={16} />
              <span>LinkedIn</span>
            </a>
          )}

          {links?.github && (
            <a
              href={links.github}
              target="_blank"
              rel="noreferrer"
              className="contact-pill-link"
            >
              <GithubIcon size={16} />
              <span>GitHub</span>
            </a>
          )}
        </div>
      </motion.div>
    </section>
  );
}
