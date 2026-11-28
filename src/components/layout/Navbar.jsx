import { useState, useEffect } from "react";
import {
  GithubIcon,
  LinkedinIcon,
  XIcon,
  WhatsAppIcon,
  MenuIcon,
  CloseIcon,
  MailIcon,
  ArrowRightIcon,
} from "@/components/common/Icons";

export function Navbar({ name, links }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleHash = () => setMobileMenuOpen(false);
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    const origOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = origOverflow;
    };
  }, [mobileMenuOpen]);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="wrapper navbar-content">
        <a href="#" className="logo" aria-label="Home" onClick={handleNavClick}>
          <span className="logo-symbol">YT</span>
          <span className="logo-text">{name}</span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="nav-links" aria-label="Page Sections">
          <a href="#services" className="nav-link">Services</a>
          <a href="#work" className="nav-link">Portfolio</a>
          <a href="#skills" className="nav-link">Stack</a>
          <a href="#process" className="nav-link">Process</a>
          <a href="#contact" className="nav-link">Contact</a>
        </nav>

        <div className="nav-right">
          {/* Social Nav Icons */}
          <div className="social-nav">
            {links?.github && (
              <a
                href={links.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="social-btn"
              >
                <GithubIcon size={17} />
              </a>
            )}
            {links?.linkedin && (
              <a
                href={links.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="social-btn"
              >
                <LinkedinIcon size={17} />
              </a>
            )}
            {links?.x && (
              <a
                href={links.x}
                target="_blank"
                rel="noreferrer"
                aria-label="X (Twitter)"
                className="social-btn"
              >
                <XIcon size={15} />
              </a>
            )}
            {links?.whatsapp && (
              <a
                href={links.whatsapp}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="social-btn"
                title="Chat on WhatsApp"
              >
                <WhatsAppIcon size={16} />
              </a>
            )}
          </div>

          {/* KR Studio Royal Indigo Pill Button */}
          <a href="#contact" className="nav-cta-btn">
            <span>Contact</span>
          </a>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            className={`mobile-menu-btn ${mobileMenuOpen ? "active" : ""}`}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Backdrop */}
      <div
        className={`mobile-nav-backdrop ${mobileMenuOpen ? "open" : ""}`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Drawer Navigation */}
      <nav
        className={`mobile-nav-drawer ${mobileMenuOpen ? "open" : ""}`}
        aria-label="Mobile Navigation"
        aria-hidden={!mobileMenuOpen}
      >
        <div className="mobile-nav-inner">
          <div className="mobile-nav-links">
            <a href="#services" className="mobile-nav-link" onClick={handleNavClick}>
              <span className="mobile-nav-num">01</span>
              <span className="mobile-nav-label">Services</span>
            </a>
            <a href="#work" className="mobile-nav-link" onClick={handleNavClick}>
              <span className="mobile-nav-num">02</span>
              <span className="mobile-nav-label">Portfolio</span>
            </a>
            <a href="#skills" className="mobile-nav-link" onClick={handleNavClick}>
              <span className="mobile-nav-num">03</span>
              <span className="mobile-nav-label">Stack</span>
            </a>
            <a href="#process" className="mobile-nav-link" onClick={handleNavClick}>
              <span className="mobile-nav-num">04</span>
              <span className="mobile-nav-label">Process</span>
            </a>
            <a href="#contact" className="mobile-nav-link" onClick={handleNavClick}>
              <span className="mobile-nav-num">05</span>
              <span className="mobile-nav-label">Contact</span>
            </a>
          </div>

          <div className="mobile-nav-footer">
            <a
              href="#contact"
              className="btn-kr-primary"
              onClick={handleNavClick}
              style={{ width: "100%", textAlign: "center", marginBottom: "12px" }}
            >
              <span>Contact Yash</span>
              <ArrowRightIcon size={15} />
            </a>

            <div className="mobile-social-nav">
              {links?.github && (
                <a
                  href={links.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="social-btn"
                >
                  <GithubIcon size={18} />
                </a>
              )}
              {links?.linkedin && (
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="social-btn"
                >
                  <LinkedinIcon size={18} />
                </a>
              )}
              {links?.whatsapp && (
                <a
                  href={links.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                  className="social-btn"
                >
                  <WhatsAppIcon size={18} />
                </a>
              )}
              {links?.gmail && (
                <a
                  href={links.gmail}
                  aria-label="Email"
                  className="social-btn"
                >
                  <MailIcon size={18} />
                </a>
              )}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
