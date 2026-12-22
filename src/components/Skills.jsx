import React from "react";
import { SKILLS } from "../data/skills";

const Skills = () => {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="bg-mist py-20 lg:py-28">
      <div className="shell">
        <h2 id="skills-heading" className="section-title">
          What I work with
        </h2>
        <dl className="mt-10 border-b border-ink/15 lg:mt-14">
          {SKILLS.map((group) => (
            <div
              key={group.title}
              className="grid gap-1.5 border-t border-ink/15 py-5 lg:grid-cols-12 lg:gap-10"
            >
              <dt className="text-lg font-semibold lg:col-span-4">{group.title}</dt>
              <dd className="text-lg leading-relaxed lg:col-span-8">
                {group.items.join(", ")}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Skills;
