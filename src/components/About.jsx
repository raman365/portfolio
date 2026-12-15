import React from "react";
import { motion } from "framer-motion";
import { FiCpu, FiSmartphone, FiCheckCircle } from "react-icons/fi";
import Section, { SectionHeading, revealVariants } from "./Section";

const STATS = [
  { value: "7+", label: "Years experience" },
  { value: "20+", label: "Projects shipped" },
  { value: "10+", label: "Happy clients" },
];

const HOW_I_WORK = [
  {
    icon: <FiCpu />,
    title: "AI tools, my decisions",
    text: "I build with Claude Code to ship faster. The architecture decisions, code review and tests are mine.",
  },
  {
    icon: <FiSmartphone />,
    title: "Fast on a real phone",
    text: "I care about how fast it loads and how it behaves on a real phone, not only on a big screen.",
  },
  {
    icon: <FiCheckCircle />,
    title: "Built to do the job",
    text: "Looks matter, but the real test is whether it does the job it was built for.",
  },
];

const About = () => {
  return (
    <Section id="about" className="bg-bg" labelledBy="about-heading">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div variants={revealVariants}>
          <SectionHeading id="about-heading" kicker="04 / About" accent="code">
            Behind the
          </SectionHeading>
        </motion.div>
        <motion.p
          className="text-muted text-lg leading-relaxed mt-6"
          variants={revealVariants}
        >
          I started as a web developer at Winzor Pharmaceuticals, then joined
          Shoot The Moon, a London creative agency, as a frontend developer.
          I&apos;ve also freelanced for schools, property businesses and
          e-commerce brands, and I&apos;m currently on a full stack contract
          at Code Aquarius.
        </motion.p>
        <motion.p className="text-muted mt-4" variants={revealVariants}>
          Outside work: Newcastle United fan, regular at the gym, and a keen
          baker.
        </motion.p>
        <motion.p
          className="font-serif italic text-accent text-xl mt-6"
          variants={revealVariants}
        >
          Let&apos;s build something people remember.
        </motion.p>
      </div>

      <motion.div className="max-w-5xl mx-auto mt-14" variants={revealVariants}>
        <h3 className="font-display font-semibold text-xl md:text-2xl text-cream text-center">
          How I work
        </h3>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          {HOW_I_WORK.map((point) => (
            <li key={point.title} className="glass rounded-2xl p-6">
              <span className="w-10 h-10 rounded-full bg-accent/10 text-accent flex items-center justify-center text-lg">
                {point.icon}
              </span>
              <h4 className="font-display font-semibold text-cream mt-4">
                {point.title}
              </h4>
              <p className="text-sm text-muted mt-2 leading-relaxed">
                {point.text}
              </p>
            </li>
          ))}
        </ul>
      </motion.div>

      <motion.div
        className="grid grid-cols-3 gap-4 max-w-2xl mx-auto mt-12"
        variants={revealVariants}
      >
        {STATS.map((s) => (
          <div key={s.label} className="glass rounded-2xl py-6 text-center">
            <div className="font-display text-3xl md:text-4xl font-bold text-accent">
              {s.value}
            </div>
            <div className="text-xs md:text-sm text-muted mt-1">{s.label}</div>
          </div>
        ))}
      </motion.div>
    </Section>
  );
};

export default About;
