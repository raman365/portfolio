import React, { useState } from "react";
import { flushSync } from "react-dom";
import Icon from "./Icon";
import Featured from "./Featured";
import { PROJECTS, CLIENT_SITES } from "../data/projects";

const INITIAL_COUNT = 6;
const FEATURED = PROJECTS.filter((p) => p.featured);
const MORE = PROJECTS.filter((p) => !p.featured);
// Filters come from the stack tags actually used in the grid.
const FILTERS = ["All", ...[...new Set(MORE.flatMap((p) => p.tags))].sort()];

// Cross-fade grid changes where the browser supports it.
function withTransition(update) {
  if (document.startViewTransition) {
    document.startViewTransition(() => flushSync(update));
  } else {
    update();
  }
}

function Tile({ project }) {
  const body = (
    <>
      <span className="block overflow-hidden rounded-md border border-line">
        <img
          src={project.src}
          alt=""
          width="800"
          height="500"
          loading="lazy"
          decoding="async"
          className="aspect-[16/10] h-auto w-full object-cover object-top"
        />
      </span>
      <h4 className="mt-4 flex items-center gap-1.5 text-xl font-semibold leading-snug underline-offset-4 group-hover:underline">
        {project.label}
        {project.href && <Icon name="external" size={17} />}
      </h4>
      <p className="mt-2 leading-relaxed text-slate">{project.description}</p>
      <p className="mt-2 text-sm font-medium">
        {project.tags.join(", ")}
        {project.status && ` (${project.status.toLowerCase()})`}
      </p>
    </>
  );

  return project.href ? (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${project.label} (opens in a new tab)`}
      className="group block"
    >
      {body}
    </a>
  ) : (
    <div>{body}</div>
  );
}

const Project = () => {
  const [active, setActive] = useState("All");
  const [expanded, setExpanded] = useState(false);

  const matches =
    active === "All" ? MORE : MORE.filter((p) => p.tags.includes(active));
  // Only the unfiltered grid is shortened.
  const collapsed = active === "All" && !expanded;
  const visible = collapsed ? matches.slice(0, INITIAL_COUNT) : matches;

  return (
    <section id="portfolio" aria-labelledby="projects-heading" className="py-20 lg:py-28">
      <div className="shell">
        <h2 id="projects-heading" className="section-title">
          Things I&apos;ve built
        </h2>

        <div className="mt-10 space-y-16 lg:mt-14 lg:space-y-24">
          {FEATURED.map((project) => (
            <Featured key={project.label} project={project} />
          ))}
        </div>

        <div className="mt-24 lg:mt-32">
          <h3 className="display text-3xl lg:text-4xl">More projects</h3>
          <div
            role="group"
            aria-label="Filter projects by technology"
            className="mt-6 flex flex-wrap gap-x-6 gap-y-3"
          >
            {FILTERS.map((tag) => (
              <button
                key={tag}
                type="button"
                aria-pressed={active === tag}
                onClick={() => withTransition(() => setActive(tag))}
                className={`border-b-[3px] pb-1 font-medium transition-colors ${
                  active === tag
                    ? "border-ink text-ink"
                    : "border-transparent text-slate hover:border-line hover:text-ink"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          <ul className="mt-9 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((project) => (
              <li key={project.label}>
                <Tile project={project} />
              </li>
            ))}
          </ul>

          {collapsed && matches.length > INITIAL_COUNT && (
            <button
              type="button"
              onClick={() => withTransition(() => setExpanded(true))}
              className="btn btn-line mt-12"
            >
              Show all {MORE.length} projects
            </button>
          )}
        </div>

        {/* Sites I support or maintain */}
        <div className="mt-24 grid gap-6 lg:mt-32 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <h3 className="display text-3xl lg:text-4xl">Client websites</h3>
            <p className="mt-3 text-slate">Sites I support and maintain.</p>
          </div>
          <ul className="border-t border-line lg:col-span-8">
            {CLIENT_SITES.map((site) => (
              <li key={site.label} className="border-b border-line">
                <a
                  href={site.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${site.label} (opens in a new tab)`}
                  className="group flex items-start justify-between gap-6 py-5"
                >
                  <span>
                    <span className="block text-xl font-semibold underline-offset-4 group-hover:underline">
                      {site.label}
                    </span>
                    <span className="mt-1 block text-slate">{site.note}</span>
                  </span>
                  <Icon name="external" size={20} className="mt-1.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Project;
