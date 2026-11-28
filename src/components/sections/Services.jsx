import { motion } from "framer-motion";
import {
  MonitorIcon,
  SmartphoneIcon,
  RocketIcon,
  ZapIcon,
  CheckIcon,
  ArrowRightIcon,
} from "@/components/common/Icons";

const SERVICE_META = {
  "web-platforms": {
    icon: MonitorIcon,
    themeClass: "service-icon-purple",
  },
  "mobile-apps": {
    icon: SmartphoneIcon,
    themeClass: "service-icon-orange",
  },
  "full-mvp": {
    icon: RocketIcon,
    themeClass: "service-icon-blue",
  },
  optimization: {
    icon: ZapIcon,
    themeClass: "service-icon-emerald",
  },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

export function Services({ services }) {
  if (!services || services.length === 0) return null;

  return (
    <section id="services" className="section-container services-section-kr">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
      >
        {/* <div className="section-kicker">
          <span className="kicker-badge">01</span>
          <span className="kicker-sep">/</span>
          <span className="kicker-label">Services</span>
        </div> */}
        <h2 className="section-title">What I Can Do For You</h2>
        <p className="section-subtitle">
          Clean, modern engineering for founders and businesses looking to build web platforms, mobile apps, or launch their MVP fast.
        </p>
      </motion.div>

      <motion.div
        className="services-grid-kr"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
      >
        {services.map((service) => {
          const meta = SERVICE_META[service.id] || {
            icon: ZapIcon,
            themeClass: "service-icon-purple",
          };
          const Icon = meta.icon;

          return (
            <motion.article
              key={service.id}
              variants={cardVariants}
              className="service-card-kr"
            >
              <div className={`service-icon-box ${meta.themeClass}`}>
                <Icon size={24} />
              </div>

              <h3 className="service-title-kr">{service.title}</h3>
              <p className="service-desc-kr">{service.desc}</p>

              <ul className="service-deliverables-kr">
                {service.deliverables.map((item) => (
                  <li key={item} className="service-deliv-item-kr">
                    <span className="service-check-kr">
                      <CheckIcon size={12} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="service-footer-kr">
                <span className="service-timeline-kr">
                  Delivery: {service.timeline}
                </span>
                <a href="#contact" className="service-link-kr">
                  <span>Inquire</span>
                  <ArrowRightIcon size={14} />
                </a>
              </div>
            </motion.article>
          );
        })}
      </motion.div>
    </section>
  );
}
