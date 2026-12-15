import React from "react";
import { motion } from "framer-motion";
import Section, { SectionHeading, revealVariants } from "./Section";
import { SKILLS } from "../data/skills";

function Badge({ icon, label }) {
  return (
    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm bg-white/5 border border-white/10 text-cream/90 hover:border-accent/50 hover:text-accent transition-colors">
      <span className="text-accent text-base">{icon}</span>
      {label}
    </span>
  );
}

function CategoryCard({ title, items, wide }) {
  return (
    <motion.div
      variants={revealVariants}
      className={`glass rounded-xl p-6 hover:shadow-glow-sm transition-shadow ${
        wide ? "md:col-span-2" : ""
      }`}
    >
      <h3 className="font-display font-semibold text-lg mb-4">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <Badge key={item.label} icon={item.icon} label={item.label} />
        ))}
      </div>
    </motion.div>
  );
}

const Skills = () => {
  return (
    <Section id="skills" className="bg-surface" labelledBy="skills-heading">
      <motion.div className="text-center mb-10" variants={revealVariants}>
        <SectionHeading
          id="skills-heading"
          kicker="03 / Toolbox"
          accent="work with"
        >
          What I
        </SectionHeading>
        <p className="text-muted mt-4">
          The tools and platforms behind my day-to-day work.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {SKILLS.map((group, i) => (
          <CategoryCard
            key={group.title}
            {...group}
            // An odd card out spans the full row so the grid stays even.
            wide={SKILLS.length % 2 === 1 && i === SKILLS.length - 1}
          />
        ))}
      </div>
    </Section>
  );
};

export default Skills;
