import React from "react";

const STATS = [
  { value: "7+", label: "years experience" },
  { value: "20+", label: "projects shipped" },
  { value: "10+", label: "happy clients" },
];

const HOW_I_WORK = [
  {
    title: "AI tools, my decisions",
    text: "I build with Claude Code to ship faster. The architecture decisions, code review and tests are mine.",
  },
  {
    title: "Fast on a real phone",
    text: "I care about how fast it loads and how it behaves on a real phone, not only on a big screen.",
  },
  {
    title: "Built to do the job",
    text: "Looks matter, but the real test is whether it does the job it was built for.",
  },
];

const About = () => {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-20 lg:py-28">
      <div className="shell">
        <h2 id="about-heading" className="section-title">
          Behind the code
        </h2>
        <div className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="text-xl leading-relaxed lg:text-2xl lg:leading-relaxed">
              I started as a web developer at Winzor Pharmaceuticals, then
              joined Shoot The Moon, a London creative agency, as a frontend
              developer. I&apos;ve also freelanced for schools, property
              businesses and e-commerce brands, and I&apos;m currently on a
              full stack contract at Code Aquarius.
            </p>
            <p className="mt-5 text-lg text-slate">
              Outside work: Newcastle United fan, regular at the gym, and a
              keen baker.
            </p>
          </div>
          <ul className="space-y-2 text-lg lg:col-span-3 lg:col-start-10 lg:pt-1.5">
            {STATS.map((s) => (
              <li key={s.label}>
                <span className="font-semibold">{s.value}</span> {s.label}
              </li>
            ))}
          </ul>
        </div>

        <h3 className="display mt-20 text-3xl lg:text-4xl">How I work</h3>
        <ul className="mt-8 grid gap-8 md:grid-cols-3 md:gap-10">
          {HOW_I_WORK.map((point) => (
            <li key={point.title}>
              <h4 className="text-xl font-semibold">{point.title}</h4>
              <p className="mt-2 leading-relaxed text-slate">{point.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default About;
