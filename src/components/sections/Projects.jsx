import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { StoreButton } from "@/components/common/StoreButton";
import {
  ArrowRightIcon,
  ExternalLinkIcon,
  GlobeIcon,
  MonitorIcon,
  SmartphoneIcon,
  CheckIcon,
  ShieldCheckIcon,
  ZapIcon,
} from "@/components/common/Icons";

const FILTERS = [
  { id: "all", label: "All Shipped Work" },
  { id: "web", label: "Websites (React & Next.js)" },
  { id: "mobile", label: "Mobile Apps (Flutter)" },
];

export function Projects({ projects }) {
  const [activeFilter, setActiveFilter] = useState("all");

  if (!projects || projects.length === 0) return null;

  const webCount = projects.filter((p) => p.type === "web").length;
  const mobileCount = projects.filter((p) => p.type === "mobile").length;

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.type === activeFilter);

  return (
    <section id="work" className="section-container">
      <div className="projects-header-wrap">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
        >
          {/* <div className="section-kicker">
            <span className="kicker-badge">02</span>
            <span className="kicker-sep">/</span>
            <span className="kicker-label">Selected Portfolio</span>
          </div> */}
          <h2 className="section-title">Featured Web &amp; Mobile Products</h2>
          <p className="section-subtitle">
            Real products built and shipped across React, Next.js, and Flutter—powering live operations in healthcare, sports, travel, HR, and community matchmaking.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          className="work-filter-tabs"
          role="tablist"
          aria-label="Filter work by platform"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {FILTERS.map((tab) => {
            const count =
              tab.id === "all"
                ? projects.length
                : tab.id === "web"
                  ? webCount
                  : mobileCount;
            const isActive = activeFilter === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`filter-tab-btn ${isActive ? "active" : ""}`}
                onClick={() => setActiveFilter(tab.id)}
              >
                {tab.id === "web" && <MonitorIcon size={14} />}
                {tab.id === "mobile" && <SmartphoneIcon size={14} />}
                <span>{tab.label}</span>
                <span className="filter-count-badge">{count}</span>
              </button>
            );
          })}
        </motion.div>
      </div>

      <motion.div layout className="apps-grid apps-grid-enhanced">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => {
            const isWeb = project.type === "web";
            const firstScreenshot = project.screenshots?.[0];
            const previewImg =
              typeof firstScreenshot === "object" && firstScreenshot !== null
                ? firstScreenshot.src
                : firstScreenshot || project.previewImage;
            const tags = project.tags || project.keyFeatures?.slice(0, 3) || [];

            return (
              <motion.article
                layout
                key={project.id || project.name}
                initial={{ opacity: 0, scale: 0.94, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: 10 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="project-card-premium"
              >
                {/* Visual Preview Showcase Window */}
                <div className="project-preview-showcase">
                  {/* Browser Bar */}
                  <div className="project-window-bar">
                    <div className="project-window-dots" aria-hidden="true">
                      <span className="w-dot w-dot-red" />
                      <span className="w-dot w-dot-yellow" />
                      <span className="w-dot w-dot-green" />
                    </div>

                    {isWeb ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="project-window-url"
                        title={`Visit ${project.displayUrl}`}
                      >
                        <GlobeIcon size={11} />
                        <span>{project.displayUrl}</span>
                        <ExternalLinkIcon size={10} />
                      </a>
                    ) : (
                      <div className="project-window-title">
                        <SmartphoneIcon size={12} />
                        <span>{project.framework || "Flutter"} Mobile App</span>
                      </div>
                    )}

                    <span
                      className="project-tech-badge"
                      style={{
                        color: project.accent || "#5b45ff",
                        borderColor: `${project.accent || "#5b45ff"}35`,
                        backgroundColor: `${project.accent || "#5b45ff"}12`,
                      }}
                    >
                      {project.framework || "Flutter"}
                    </span>
                  </div>

                  {/* Visual Canvas Display */}
                  <div className="project-canvas-stage">
                    {isWeb ? (
                      // Custom High-Fidelity Website Preview Canvas
                      <div className={`web-site-mockup web-site-${project.id}`}>
                        {/* Koreme Web Mockup */}
                        {project.id === "mykoreme-web" && (
                          <div className="mockup-ui-koreme">
                            <div className="mockup-header-bar">
                              <span className="mockup-brand-title">KOREME MEDICAL</span>
                              <span className="mockup-nav-chip">Telehealth Portal</span>
                            </div>
                            <div className="mockup-hero-row">
                              <div className="mockup-hero-text">
                                <span className="mockup-kicker-tag">Anti-Aging &amp; Longevity</span>
                                <span className="mockup-headline">Physician-Guided Care</span>
                              </div>
                              <div className="mockup-status-box">
                                <span className="live-pulse-dot" />
                                <span>Active Patient Flow</span>
                              </div>
                            </div>
                            <div className="mockup-widgets-row">
                              <div className="mockup-widget-card">
                                <ShieldCheckIcon size={12} />
                                <span>Lab Intake &amp; Tracking</span>
                              </div>
                              <div className="mockup-widget-card">
                                <ZapIcon size={12} />
                                <span>AI Clinical Advice</span>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Mindto Web Mockup */}
                        {project.id === "mindto-web" && (
                          <div className="mockup-ui-mindto">
                            <div className="mockup-header-bar">
                              <span className="mockup-brand-title" style={{ color: "#16a34a" }}>
                                MINDTO SPORTS
                              </span>
                              <span className="mockup-nav-chip" style={{ color: "#16a34a", borderColor: "rgba(22, 163, 74, 0.25)" }}>
                                Athlete AI
                              </span>
                            </div>
                            <div className="mockup-hero-row">
                              <div className="mockup-hero-text">
                                <span className="mockup-kicker-tag" style={{ color: "#16a34a" }}>Sports Psychology</span>
                                <span className="mockup-headline">Train Your Mind</span>
                              </div>
                              <div className="mockup-status-box" style={{ background: "#ecfdf5", color: "#065f46", borderColor: "#a7f3d0" }}>
                                <span className="live-pulse-dot" />
                                <span>98% Mental Focus</span>
                              </div>
                            </div>
                            <div className="mockup-widgets-row">
                              <div className="mockup-widget-card">
                                <span>🎧 4-min Audio Journeys</span>
                              </div>
                              <div className="mockup-widget-card">
                                <span>⚡ Athlete Onboarding</span>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Niyyah Marriage Mockup */}
                        {project.id === "niyyah-marriage" && (
                          <div className="mockup-ui-niyyah">
                            <div className="mockup-header-bar">
                              <span className="mockup-brand-title" style={{ color: "#b45309" }}>
                                NIYYAH MARRIAGE
                              </span>
                              <span className="mockup-nav-chip" style={{ color: "#b45309", borderColor: "rgba(180, 83, 9, 0.25)" }}>
                                EN / FR
                              </span>
                            </div>
                            <div className="mockup-hero-row">
                              <div className="mockup-hero-text">
                                <span className="mockup-kicker-tag" style={{ color: "#b45309" }}>Privacy-First Courtship</span>
                                <span className="mockup-headline">Halal Matchmaking</span>
                              </div>
                              <div className="mockup-status-box" style={{ background: "#fffbeb", color: "#92400e", borderColor: "#fde68a" }}>
                                <CheckIcon size={12} />
                                <span>Verified Proposals</span>
                              </div>
                            </div>
                            <div className="mockup-widgets-row">
                              <div className="mockup-widget-card">
                                <span>🔒 1-at-a-time Intro</span>
                              </div>
                              <div className="mockup-widget-card">
                                <span>🌍 EU, US &amp; Canada</span>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Hover Overlay Button */}
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="canvas-hover-overlay"
                          aria-label={`Visit live website for ${project.name}`}
                        >
                          <span>Explore Live Website</span>
                          <ExternalLinkIcon size={14} />
                        </a>
                      </div>
                    ) : (
                      // Mobile Showcase Graphic with Phone Mockup
                      <div className="mobile-mockup-viewport">
                        {previewImg && (
                          <div className="mobile-phone-frame">
                            <img
                              src={previewImg}
                              alt={`${project.name} app screen`}
                              className="mobile-phone-screen"
                              loading="lazy"
                            />
                          </div>
                        )}
                        <div className="mobile-mockup-details">
                          <span className="mobile-live-badge">
                            <span className="live-pulse-dot" />
                            <span>iOS &amp; Android</span>
                          </span>
                          <span className="mobile-app-store-tag">
                            App Store &amp; Play Store
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="project-card-body">
                  {/* Identity Row: Logo + Name + Live Badge */}
                  <div className="project-identity-row">
                    <div
                      className="project-logo-box"
                      style={{
                        boxShadow: `0 6px 18px -4px ${project.accent || "#5b45ff"}33`,
                        borderColor: `${project.accent || "#5b45ff"}35`,
                      }}
                    >
                      {project.logo ? (
                        <img
                          src={project.logo}
                          alt={`${project.name} logo`}
                          className="project-logo-img"
                          loading="lazy"
                        />
                      ) : (
                        <span
                          className="project-monogram-text"
                          style={{ background: project.accentGradient }}
                        >
                          {project.brandInitials || project.name.slice(0, 2).toUpperCase()}
                        </span>
                      )}
                    </div>

                    <div className="project-name-col">
                      <div className="project-title-status">
                        <h3 className="project-title-name">{project.name}</h3>
                        <span className="project-status-pill">
                          <span className="live-pulse-dot" />
                          <span>Live</span>
                        </span>
                      </div>
                      <span className="project-category-tag">{project.category}</span>
                    </div>
                  </div>

                  {/* Punchy Value Description */}
                  <p className="project-card-description">{project.desc}</p>

                  {/* Clean Non-Hanging Feature Badges */}
                  <div className="project-tags-capsules">
                    {tags.map((tag) => (
                      <span key={tag} className="project-tag-capsule">
                        <span className="tag-dot" style={{ background: project.accent || "#5b45ff" }} />
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>

                  {/* Metrics Strip */}
                  {project.previewMetrics && (
                    <div className="project-metrics-grid">
                      {project.previewMetrics.map((m) => (
                        <div key={m.label} className="project-metric-cell">
                          <span className="metric-cell-label">{m.label}</span>
                          <span className="metric-cell-value">{m.value}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Card Actions Bar: Balanced & Even */}
                  <div className="project-card-actions">
                    {isWeb ? (
                      <div className="web-actions-row">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-project-live"
                        >
                          <span>Visit Website</span>
                          <ExternalLinkIcon size={13} />
                        </a>

                        <a
                          href={`#/project/${project.id}`}
                          className="btn-project-case"
                          aria-label={`View ${project.name} case study`}
                        >
                          <span>Case Study</span>
                          <ArrowRightIcon size={14} />
                        </a>
                      </div>
                    ) : (
                      <div className="mobile-actions-stack">
                        <div className="mobile-store-row">
                          <StoreButton platform="play" href={project.playStore} label="Google Play" />
                          <StoreButton platform="apple" href={project.appStore} label="App Store" />
                        </div>
                        <a
                          href={`#/project/${project.id}`}
                          className="btn-project-case btn-project-case-full"
                          aria-label={`View ${project.name} case study`}
                        >
                          <span>View Case Study</span>
                          <ArrowRightIcon size={14} />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
