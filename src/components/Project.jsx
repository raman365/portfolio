import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowUpRight, FiLock, FiChevronDown } from "react-icons/fi";
import Section, { SectionHeading, revealVariants } from "./Section";
import CaseStudy from "./CaseStudy";
import { PROJECTS, CLIENT_SITES } from "../data/projects";

const INITIAL_COUNT = 9;

function CardBody({ project }) {
  return (
    <>
      <div className="relative overflow-hidden">
        <img
          src={project.src}
          alt={`${project.label} screenshot`}
          loading="lazy"
          decoding="async"
          className="w-full h-44 object-cover object-top brightness-90 group-hover:brightness-100 group-hover:scale-105 transition-all duration-500"
        />
        <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-bg/70 flex items-center justify-center text-accent opacity-0 group-hover:opacity-100 transition-opacity">
          {project.href ? <FiArrowUpRight size={16} /> : <FiLock size={14} />}
        </span>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-display font-semibold text-lg text-cream group-hover:text-accent transition-colors">
          {project.label}
        </h3>
        <p className="text-sm text-muted mt-2 flex-1">{project.description}</p>
        <div className="flex flex-wrap gap-2 mt-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-md text-xs font-medium bg-white/5 text-muted border border-white/10"
            >
              {tag}
            </span>
          ))}
          {project.status && (
            <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-accent/10 text-accent border border-accent/20">
              {project.status}
            </span>
          )}
        </div>
      </div>
    </>
  );
}

// Compact list of sites I support or maintain.
function ClientSites() {
  return (
    <motion.div className="mt-16 md:mt-20" variants={revealVariants}>
      <h3 className="font-display font-semibold text-xl md:text-2xl text-cream text-center">
        Client websites
      </h3>
      <p className="text-muted text-sm text-center mt-2">
        Sites I support and maintain.
      </p>
      <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 max-w-5xl mx-auto">
        {CLIENT_SITES.map((site) => (
          <li key={site.label}>
            <a
              href={site.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${site.label} (opens in a new tab)`}
              className="group glass rounded-xl p-5 h-full flex flex-col hover:border-accent/40 hover:shadow-glow-sm transition-all"
            >
              <span className="flex items-start justify-between gap-3">
                <span className="font-display font-semibold text-cream group-hover:text-accent transition-colors">
                  {site.label}
                </span>
                <FiArrowUpRight className="shrink-0 mt-1 text-accent" />
              </span>
              <span className="text-sm text-muted mt-2 flex-1">{site.note}</span>
              <span className="text-xs text-accent/80 mt-3 truncate">
                {site.domain}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

const Project = () => {
  const [active, setActive] = useState("All");
  const [expanded, setExpanded] = useState(false);

  // Build the filter bar from the tags actually present.
  const tags = useMemo(() => {
    const set = new Set();
    PROJECTS.forEach((p) => p.tags.forEach((t) => set.add(t)));
    return ["All", ...[...set].sort()];
  }, []);

  const filtered =
    active === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.tags.includes(active));

  // Collapse only applies to the unfiltered view; a chosen filter shows
  // everything that matches.
  const collapsed = active === "All" && !expanded;
  const visible = collapsed ? filtered.slice(0, INITIAL_COUNT) : filtered;
  const hiddenCount = filtered.length - visible.length;

  const cardClass =
    "group glass rounded-2xl overflow-hidden flex flex-col hover:-translate-y-1 hover:border-accent/40 hover:shadow-glow-sm transition-all duration-300";
  const cardMotion = {
    layout: true,
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.95 },
    transition: { duration: 0.3 },
  };

  return (
    <Section id="portfolio" className="bg-surface" labelledBy="projects-heading">
      <motion.div className="text-center mb-8" variants={revealVariants}>
        <SectionHeading
          id="projects-heading"
          kicker="01 / Selected Work"
          accent="built"
        >
          Things I&apos;ve
        </SectionHeading>
        <p className="text-muted mt-4">
          Client work, products and experiments. Pick a technology to filter.
        </p>
      </motion.div>

      {/* Filter bar */}
      <motion.div
        className="flex flex-wrap justify-center gap-2 mb-10"
        variants={revealVariants}
        role="group"
        aria-label="Filter projects by technology"
      >
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setActive(tag)}
            aria-pressed={active === tag}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              active === tag
                ? "bg-accent text-ink"
                : "glass text-muted hover:text-accent"
            }`}
          >
            {tag}
          </button>
        ))}
      </motion.div>

      {/* Cards */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {visible.map((project) =>
            project.href ? (
              <motion.a
                key={project.label}
                {...cardMotion}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.label} (opens in a new tab)`}
                className={cardClass}
              >
                <CardBody project={project} />
              </motion.a>
            ) : (
              <motion.div key={project.label} {...cardMotion} className={cardClass}>
                <CardBody project={project} />
              </motion.div>
            )
          )}
        </AnimatePresence>
      </motion.div>

      {/* View all */}
      {collapsed && hiddenCount > 0 && (
        <motion.div className="text-center mt-10" variants={revealVariants}>
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="inline-flex items-center gap-2 px-6 py-3 glass text-cream font-semibold rounded-full hover:text-accent hover:border-accent/40 transition-colors"
          >
            View all {PROJECTS.length} projects
            <FiChevronDown />
          </button>
        </motion.div>
      )}

      {/* Longer write-ups for projects that have one */}
      {PROJECTS.filter((p) => p.caseStudy).map((project) => (
        <CaseStudy key={project.label} project={project} />
      ))}

      <ClientSites />
    </Section>
  );
};

export default Project;
