import React from "react";
import { EXPERIENCE, EDUCATION } from "../data/experience";

function Row({ start, end, title, place, highlights }) {
  return (
    <li className="grid gap-2 border-t border-line py-8 lg:grid-cols-12 lg:gap-10">
      <p className="font-medium text-slate lg:col-span-4 lg:pt-0.5">
        {start} to {end}
      </p>
      <div className="lg:col-span-8">
        <h3 className="text-xl font-semibold leading-snug">{title}</h3>
        {place && <p className="mt-0.5 text-lg">{place}</p>}
        {highlights?.length > 0 && (
          <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-5 text-slate marker:text-ink/40">
            {highlights.map((point) => (
              <li key={point} className="leading-relaxed">
                {point}
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}

const Experience = () => {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="pb-20 lg:pb-28">
      <div className="shell">
        <h2 id="experience-heading" className="section-title">
          Where I&apos;ve worked
        </h2>
        <ol className="mt-10 border-b border-line lg:mt-14">
          {EXPERIENCE.map((job) => (
            <Row
              key={`${job.role}-${job.start}`}
              start={job.start}
              end={job.end}
              title={job.role}
              place={[job.company, job.location].filter(Boolean).join(", ")}
              highlights={job.highlights}
            />
          ))}
          {EDUCATION.map((ed) => (
            <Row
              key={ed.qualification}
              start={ed.start}
              end={ed.end}
              title={ed.qualification}
              place={ed.institution}
            />
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
