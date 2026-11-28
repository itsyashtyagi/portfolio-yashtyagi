import { motion } from "framer-motion";
import {
  CodeIcon,
  LayersIcon,
  SmartphoneIcon,
  CpuIcon,
  RocketIcon,
  DatabaseIcon,
  ShieldCheckIcon,
  MonitorIcon,
} from "@/components/common/Icons";

const CATEGORY_META = {
  "Web Frontend & SSR": {
    icon: MonitorIcon,
    badge: "Web Stack",
    featured: true,
  },
  "Cross-Platform Mobile": {
    icon: LayersIcon,
    badge: "Mobile Core",
    featured: true,
  },
  "Native Mobile Platforms": {
    icon: SmartphoneIcon,
    badge: "Native OS",
  },
  "State & Architecture": {
    icon: CpuIcon,
    badge: "Clean Code",
  },
  "Deployment & Store Releases": {
    icon: RocketIcon,
    badge: "Launch",
  },
  "Backend, Auth & Cloud": {
    icon: DatabaseIcon,
    badge: "Integrations",
  },
  "Quality, Testing & Workflow": {
    icon: ShieldCheckIcon,
    badge: "Reliability",
  },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

export function Skills({ skills }) {
  if (!skills || skills.length === 0) return null;

  return (
    <section id="skills" className="section-container skills-section">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
      >
        {/* <div className="section-kicker">
          <span className="kicker-badge">03</span>
          <span className="kicker-sep">/</span>
          <span className="kicker-label">Engineering Stack</span>
        </div> */}
        <h2 className="section-title">Full-Stack Web &amp; Mobile Toolkit</h2>
        <p className="section-subtitle">
          Modern technologies I use to build lightning-fast SEO-friendly web platforms and smooth 60fps iOS &amp; Android apps without friction.
        </p>
      </motion.div>

      <motion.div
        className="skills-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
      >
        {skills.map((group) => {
          const meta = CATEGORY_META[group.category] || {
            icon: CodeIcon,
            badge: "Stack",
            featured: false,
          };
          const Icon = meta.icon;
          const isFeatured = Boolean(group.featured || meta.featured);

          return (
            <motion.div
              key={group.category}
              variants={cardVariants}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className={`skill-card ${isFeatured ? "skill-card-featured" : ""}`}
            >
              <div className="skill-card-header">
                <div className="skill-card-identity">
                  <div className="skill-icon-wrap">
                    <Icon size={16} />
                  </div>
                  <h3 className="skill-category-title">{group.category}</h3>
                </div>
                <span className="skill-category-badge">{meta.badge}</span>
              </div>

              <div className="skill-tags">
                {group.items.map((skill) => {
                  const isPrimary =
                    skill === "Flutter" ||
                    skill === "Next.js" ||
                    skill === "React";

                  return (
                    <span
                      key={skill}
                      className={`skill-tag ${isPrimary ? "skill-tag-primary" : ""}`}
                    >
                      {isPrimary && <span className="skill-dot-primary" />}
                      <span className="skill-tag-name">{skill}</span>
                    </span>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
