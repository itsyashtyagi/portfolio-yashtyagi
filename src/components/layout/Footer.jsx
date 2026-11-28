export function Footer({ name, tagline = "Freelance Web & Mobile Developer • React, Next.js & Flutter" }) {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer">
      <div className="wrapper footer-container">
        <div className="footer-top">
          <div className="footer-left">
            <span className="footer-brand">{name}</span>
            <span className="footer-tagline">{tagline}</span>
          </div>

          <div className="footer-links">
            <a href="#services">Services</a>
            <a href="#work">Work</a>
            <a href="#skills">Stack</a>
            <a href="#process">Process</a>
            <a href="#contact">Contact</a>
          </div>
        </div>

        <div className="footer-divider" />

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {currentYear} {name}. Designed with modern React &amp; Framer Motion. Available worldwide for freelance contracts.
          </p>
          <button
            type="button"
            onClick={handleScrollToTop}
            className="footer-top-btn"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="18 15 12 9 6 15" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}
