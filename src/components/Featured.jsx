import React, { useRef, useState } from "react";
import Icon from "./Icon";

function List({ title, items }) {
  return (
    <div>
      <h4 className="font-semibold">{title}</h4>
      <ul className="mt-3 list-disc space-y-2.5 pl-5 text-slate marker:text-ink/40">
        {items.map((item) => (
          <li key={item} className="leading-relaxed">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

// A large project: screenshot on the client's own colour, details beside
// it. Projects with `tryIt` can be opened and used inside the panel, and
// projects with a `caseStudy` can expand it underneath.
export default function Featured({ project }) {
  const [live, setLive] = useState(false);
  const [open, setOpen] = useState(false);
  const article = useRef(null);

  // The running app takes the full width, so bring its top into view.
  const toggleLive = () => {
    setLive((v) => !v);
    requestAnimationFrame(() => article.current?.scrollIntoView());
  };
  const { label, href, caseStudy: cs } = project;
  const slug = label.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  return (
    <article ref={article} aria-labelledby={`${slug}-title`}>
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
        <div
          className={`rounded-lg ${live ? "p-3 lg:col-span-12" : "p-4 sm:p-8 lg:col-span-8 lg:p-10"}`}
          style={{ backgroundColor: project.colour }}
        >
          {live ? (
            <iframe
              src={href}
              title={`${label}, running live`}
              className="block h-[min(46rem,calc(100svh-12rem))] w-full rounded bg-white"
            />
          ) : (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={-1}
              aria-hidden="true"
              className="block"
            >
              <img
                src={project.large}
                alt=""
                width="1600"
                height="1000"
                loading="lazy"
                decoding="async"
                className="h-auto w-full rounded"
              />
            </a>
          )}
        </div>

        <div className={live ? "lg:col-span-7" : "lg:col-span-4"}>
          <h3 id={`${slug}-title`} className="display text-3xl lg:text-4xl">
            {label}
          </h3>
          <p className="mt-4 text-lg leading-relaxed">{project.description}</p>
          <p className="mt-3 text-slate">
            {project.tags.join(", ")}
            {project.status && ` (${project.status.toLowerCase()})`}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 font-semibold">
            {/* Using the app in the page needs room, so phones get the link. */}
            {project.tryIt && (
              <button
                type="button"
                onClick={toggleLive}
                className="btn btn-dark hidden lg:inline-flex"
              >
                {live ? "Close the app" : "Try it here"}
              </button>
            )}
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${label} (opens in a new tab)`}
              className="link inline-flex items-center gap-1.5"
            >
              {project.tryIt ? "Open the demo" : "Visit site"}
              <Icon name="external" size={17} />
            </a>
            {cs && (
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`${slug}-case-study`}
                onClick={() => setOpen((v) => !v)}
                className="link inline-flex items-center gap-1.5"
              >
                Case study
                <Icon
                  name="chevron"
                  size={17}
                  className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                />
              </button>
            )}
          </div>
        </div>
      </div>

      {cs && (
        <div id={`${slug}-case-study`} hidden={!open} className="mt-8 rounded-lg bg-mist p-6 sm:p-10">
          <p className="max-w-3xl text-lg leading-relaxed">{cs.summary}</p>
          <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-12">
            <List title="What it does" items={cs.features} />
            <List title="How it's built" items={cs.build} />
          </div>
          <p className="mt-8 text-slate">
            <span className="font-semibold text-ink">Stack: </span>
            {cs.stack.join(", ")}
          </p>
        </div>
      )}
    </article>
  );
}
