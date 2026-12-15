import React from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import { revealVariants } from "./Section";

// Longer write-up for a project. Content comes from `caseStudy` on the
// project in src/data/projects.js.
function List({ title, items }) {
  return (
    <div>
      <h4 className="text-accent text-xs font-medium tracking-[0.2em] uppercase">
        {title}
      </h4>
      <ul className="mt-3 space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm text-muted leading-relaxed">
            <span className="mt-2 w-1.5 h-1.5 shrink-0 rounded-full bg-accent/70" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function CaseStudy({ project }) {
  const { caseStudy: cs } = project;
  const headingId = `case-${project.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return (
    <motion.article
      variants={revealVariants}
      aria-labelledby={headingId}
      className="glass rounded-2xl overflow-hidden mt-16 md:mt-20 max-w-5xl mx-auto grid md:grid-cols-[0.9fr_1.1fr]"
    >
      <div className="p-6 md:p-8 flex flex-col border-b md:border-b-0 md:border-r border-white/10">
        <p className="text-accent text-xs font-medium tracking-[0.25em] uppercase">
          Case study
        </p>
        <h3
          id={headingId}
          className="font-display font-semibold text-2xl md:text-3xl text-cream mt-2"
        >
          {project.label}
        </h3>
        <img
          src={project.src}
          alt={`${project.label} screenshot`}
          loading="lazy"
          decoding="async"
          width="800"
          height="500"
          className="mt-5 w-full rounded-xl border border-white/10"
        />
        <p className="text-muted mt-5 leading-relaxed">{cs.summary}</p>
        <div className="flex flex-wrap gap-2 mt-5">
          {cs.stack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-md text-xs font-medium bg-white/5 text-muted border border-white/10"
            >
              {tech}
            </span>
          ))}
        </div>
        {project.href && (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 mt-6 self-start px-5 py-2.5 bg-accent text-ink text-sm font-semibold rounded-full hover:bg-accent-dim transition-colors"
          >
            {project.status === "Demo" ? "Open the demo" : "Visit the site"}
            <FiArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        )}
      </div>
      <div className="p-6 md:p-8 space-y-8">
        <List title="What it does" items={cs.features} />
        <List title="How it's built" items={cs.build} />
      </div>
    </motion.article>
  );
}
