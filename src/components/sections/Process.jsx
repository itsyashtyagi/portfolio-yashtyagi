import { motion } from "framer-motion";
import { GlobeIcon, LinkedinIcon } from "@/components/common/Icons";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

export function Process({ process, experience }) {
  if (!process || process.length === 0) return null;

  return (
    <section id="process" className="section-container">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
      >
        {/* <div className="section-kicker">
          <span className="kicker-badge">04</span>
          <span className="kicker-sep">/</span>
          <span className="kicker-label">Working Together</span>
        </div> */}
        <h2 className="section-title">Transparent 4-Step Delivery</h2>
        <p className="section-subtitle">
          No agency layers or radio silence. You work directly with the engineer building your product—receiving testable preview builds every single week.
        </p>
      </motion.div>

      <motion.div
        className="process-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
      >
        {process.map((item) => (
          <motion.div
            key={item.step}
            variants={itemVariants}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="process-card"
          >
            <span className="process-step-num">{item.step}</span>
            <h3 className="process-step-title">{item.title}</h3>
            <p className="process-step-desc">{item.desc}</p>
          </motion.div>
        ))}
      </motion.div>

      {experience && experience.length > 0 && (
        <motion.div
          className="track-record-strip"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <div className="track-record-header">
            <span className="track-record-label">Production Background</span>
            <span className="track-record-sub">
              Battle-tested in high-scale engineering teams—now available for your client build
            </span>
          </div>

          <div className="track-record-items">
            {experience.map((item) => {
              const roleTitle = item.isPromoted ? item.roles?.[0]?.title : item.role;
              const period = item.isPromoted ? item.roles?.[0]?.period : item.period;

              return (
                <div key={item.company} className="track-record-card">
                  <div className="track-record-top">
                    <div>
                      <h4 className="track-record-company">{item.company}</h4>
                      <span className="track-record-role">
                        {roleTitle} • {period}
                      </span>
                    </div>
                    <div className="company-links">
                      {item.companyWebsite && (
                        <a
                          href={item.companyWebsite}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${item.company} website`}
                          className="company-link-btn"
                          title="Visit website"
                        >
                          <GlobeIcon size={14} />
                        </a>
                      )}
                      {item.companyLinkedin && (
                        <a
                          href={item.companyLinkedin}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${item.company} LinkedIn`}
                          className="company-link-btn"
                          title="Company LinkedIn"
                        >
                          <LinkedinIcon size={14} />
                        </a>
                      )}
                    </div>
                  </div>

                  {item.summary && (
                    <p className="track-record-summary">{item.summary}</p>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>
      )}
    </section>
  );
}
