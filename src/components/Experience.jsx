import React from "react";
import { motion } from "framer-motion";
import Section, { SectionHeading, revealVariants } from "./Section";
import { EXPERIENCE, EDUCATION } from "../data/experience";

function Entry({ title, subtitle, start, end, current, highlights }) {
  return (
    <li className="relative pl-8">
      {/* timeline dot */}
      <span
        aria-hidden="true"
        className={`absolute left-0 top-1.5 w-3 h-3 -translate-x-1/2 rounded-full border-2 border-accent ${
          current ? "bg-accent shadow-glow-sm" : "bg-bg"
        }`}
      />
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6">
        <h3 className="font-display font-semibold text-lg text-cream">{title}</h3>
        <p className="text-sm text-accent whitespace-nowrap">
          {start} to {end}
        </p>
      </div>
      {subtitle && <p className="text-muted mt-1">{subtitle}</p>}
      {highlights?.length > 0 && (
        <ul className="mt-3 space-y-2">
          {highlights.map((point) => (
            <li key={point} className="flex gap-3 text-sm text-muted leading-relaxed">
              <span
                aria-hidden="true"
                className="mt-2 w-1 h-1 shrink-0 rounded-full bg-accent/70"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

const Experience = () => {
  return (
    <Section id="experience" className="bg-bg" labelledBy="experience-heading">
      <motion.div className="text-center mb-12" variants={revealVariants}>
        <SectionHeading
          id="experience-heading"
          kicker="02 / Experience"
          accent="worked"
        >
          Where I&apos;ve
        </SectionHeading>
      </motion.div>

      <div className="max-w-3xl mx-auto">
        <motion.ol
          className="relative border-l border-white/10 space-y-10"
          variants={revealVariants}
        >
          {EXPERIENCE.map((job) => (
            <Entry
              key={`${job.role}-${job.start}`}
              title={job.role}
              subtitle={[job.company, job.location].filter(Boolean).join(", ")}
              start={job.start}
              end={job.end}
              current={job.end === "Present"}
              highlights={job.highlights}
            />
          ))}
        </motion.ol>

        <motion.div variants={revealVariants} className="mt-14">
          <h3 className="text-accent text-xs md:text-sm font-medium tracking-[0.25em] uppercase mb-5">
            Education
          </h3>
          <ul className="space-y-4">
            {EDUCATION.map((ed) => (
              <li
                key={ed.qualification}
                className="glass rounded-xl p-5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1"
              >
                <span>
                  <span className="font-display font-semibold text-cream">
                    {ed.qualification}
                  </span>
                  <span className="text-muted">, {ed.institution}</span>
                </span>
                <span className="text-sm text-accent whitespace-nowrap">
                  {ed.start} to {ed.end}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </Section>
  );
};

export default Experience;
