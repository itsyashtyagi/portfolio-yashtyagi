import { useState } from "react";
import { motion } from "framer-motion";
import yashPhoto from "@/assets/yash.jpg";
import {
  ArrowRightIcon,
  WhatsAppIcon,
  MonitorIcon,
  SmartphoneIcon,
  ZapIcon,
} from "@/components/common/Icons";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export function Hero({ availability, bio, links }) {
  const [inquiryText, setInquiryText] = useState("");

  const handleHireSubmit = (e) => {
    e.preventDefault();
    if (links?.whatsapp) {
      const msg = inquiryText.trim()
        ? `Hi Yash, I'm reaching out about a project: ${inquiryText.trim()}`
        : "Hi Yash, I'm reaching out to discuss a freelance web/mobile project.";
      window.open(`${links.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
    } else {
      window.location.hash = "#contact";
    }
  };

  return (
    <section id="about" className="hero-kr">
      {/* Left Column: KR Studio Editorial Pitch */}
      <motion.div
        className="hero-kr-left"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Availability Status */}
        {/* <motion.div variants={itemVariants} className="hero-availability-pill-kr">
          <span className="availability-dot-kr" aria-hidden="true" />
          <span>{availability?.status || "Available for Freelance Projects"}</span>
          <span style={{ opacity: 0.4 }}>•</span>
          <span>{availability?.responseTime || "Replies within 2 hrs"}</span>
        </motion.div> */}

        {/* Editorial Headline */}
        <motion.h1 variants={itemVariants} className="hero-title-kr">
          Building digital products, web &amp; mobile{" "}
          <span className="hero-word-accent">experience.</span>
        </motion.h1>

        {/* Bio */}
        <motion.p variants={itemVariants} className="hero-subtitle-kr">
          {bio ||
            "A Full-Stack Web & Mobile Engineer specializing in high-converting React & Next.js platforms, smooth Flutter iOS & Android apps, and rapid 2–4 week MVP launches."}
        </motion.p>

        {/* Signature KR Studio Action Hire Bar */}
        <motion.form
          variants={itemVariants}
          onSubmit={handleHireSubmit}
          className="hero-hire-bar"
        >
          <input
            type="text"
            className="hero-hire-input"
            placeholder="Your project idea or email address..."
            value={inquiryText}
            onChange={(e) => setInquiryText(e.target.value)}
          />
          <button type="submit" className="hero-hire-btn">
            <span>Hire Me</span>
            <ArrowRightIcon size={15} />
          </button>
        </motion.form>

        {/* Quick Capabilities */}
        <motion.div variants={itemVariants} className="hero-chips-kr">
          <div className="hero-chip-pill">
            <MonitorIcon size={14} />
            <span>Next.js &amp; React</span>
          </div>
          <div className="hero-chip-pill">
            <SmartphoneIcon size={14} />
            <span>Flutter iOS &amp; Android</span>
          </div>
          <div className="hero-chip-pill">
            <ZapIcon size={14} />
            <span>Fast Turnaround</span>
          </div>
          {links?.whatsapp && (
            <a
              href={links.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="hero-chip-pill"
              style={{ color: "#10b981", borderColor: "rgba(16, 185, 129, 0.25)" }}
            >
              <WhatsAppIcon size={14} />
              <span>WhatsApp Direct</span>
            </a>
          )}
        </motion.div>
      </motion.div>

      {/* Right Column: KR Studio Stage with Overlapping Circles & Floating Badges */}
      <motion.div
        className="hero-kr-stage"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
      >
        {/* Overlapping Circles */}
        <div className="backdrop-disc-purple" aria-hidden="true" />
        <div className="backdrop-disc-coral" aria-hidden="true" />

        {/* Yash's Portrait */}
        <div className="portrait-container-kr">
          <img
            src={yashPhoto}
            alt="Yash Tyagi - Web & Mobile Developer"
            className="portrait-img-kr"
            loading="eager"
          />
        </div>

        {/* Floating Review Badge (Top-Left) */}
        <motion.div
          className="floating-badge-review"
          animate={{
            y: [-4, 6, -4],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div className="review-badge-avatar">
            <img src={yashPhoto} alt="Yash Tyagi avatar" />
          </div>
          <div className="review-badge-info">
            <span className="review-badge-name">Yash Tyagi</span>
            <span className="review-badge-role">Web &amp; Mobile Engineer</span>
            <div className="review-badge-stars" aria-label="5 stars rating">
              ★★★★★
            </div>
          </div>
        </motion.div>

        {/* Floating Award / Shipped Badge (Bottom-Right) */}
        <motion.div
          className="floating-badge-award"
          animate={{
            y: [5, -5, 5],
          }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div className="award-badge-icon" aria-hidden="true">
            ✦
          </div>
          <div className="award-badge-text">
            <span className="award-badge-title">10+ Shipped Products</span>
            <span className="award-badge-sub">Web &amp; App Store Live</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
