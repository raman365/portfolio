import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowUpRight, FiLock, FiChevronDown } from "react-icons/fi";
import Section, { SectionHeading, revealVariants } from "./Section";

const cloudFrontURL = "https://dxvutl5ln4i40.cloudfront.net/";
const localImg = (slug) => `${import.meta.env.BASE_URL}projects/${slug}.webp`;

// Most impressive first. Cards without an href render as non-link cards
// (internal/private builds).
const PROJECTS = [
  {
    src: localImg("orange-door"),
    label: "The Orange Door",
    href: "https://theorangedoor.com/",
    description:
      "Booking site for luxury Little Venice studio apartments, with live availability pulled from the Guesty API.",
    tags: ["React", "API Integration"],
  },
  {
    src: localImg("orange-door-automation"),
    label: "Automated Guest Access",
    href: null,
    description:
      "Azure Functions service for The Orange Door linking Guesty reservations to UniFi door access, issuing time-limited entry codes into an SQL database automatically.",
    tags: ["Azure", "API Integration"],
  },
  {
    src: localImg("young-owners"),
    label: "Young Owners",
    href: "https://www.youngowners.com/",
    description:
      "Members portal for a Barbados property club, built in WordPress and PHP with Fygaro payments and automatic Zoho invoicing.",
    tags: ["WordPress", "API Integration"],
  },
  {
    src: localImg("harrow-short-courses"),
    label: "Harrow School Short Courses",
    href: "https://www.harrowschoolshortcourses.co.uk/",
    description:
      "Summer school site for Harrow School, handling course information, bookings and enquiries for international students.",
    tags: ["WordPress"],
  },
  {
    src: localImg("kaleb-cooper"),
    label: "Kaleb Cooper Clothing",
    href: "https://kalebcooperclothing.com/",
    description:
      "Shopify store for Kaleb Cooper's clothing brand, set up for product drops and high-traffic launches.",
    tags: ["Shopify", "E-commerce"],
  },
  {
    src: localImg("harrow-enterprises"),
    label: "Harrow School Enterprises",
    href: "https://harrowschoolenterprises.com/",
    description:
      "Commercial arm of Harrow School: venue hire, fitness, tours and weddings, with WooCommerce checkout.",
    tags: ["WordPress", "E-commerce"],
  },
  {
    src: localImg("biotell"),
    label: "Biotell",
    href: "https://biotell.com",
    description:
      "Shopify store for a UK health and beauty brand selling liquid vitamins and supplements.",
    tags: ["Shopify", "E-commerce"],
  },
  {
    src: `${cloudFrontURL}en-route.png`,
    label: "En-Route",
    href: "https://en-route.com",
    description: "Corporate marketing website with a custom CMS theme.",
    tags: ["WordPress"],
  },
  {
    src: localImg("opal-print"),
    label: "Opal Print & Production",
    href: "http://opalprintandproduction.com/",
    description:
      "Marketing site for a print and production partner covering services, gallery and contact.",
    tags: ["React"],
  },
  {
    src: localImg("reformed-body"),
    label: "Reformed Body",
    href: "https://reformedbody.co.uk/",
    description:
      "Site for a London Pilates studio, hand-coded and integrated with Mindbody for schedules and bookings.",
    tags: ["JavaScript", "API Integration"],
  },
  {
    src: localImg("studio-on-tap"),
    label: "Studio On Tap",
    href: "https://studioontap.com/",
    description:
      "Site for an on-demand design partner, presenting the studio's model, pricing and client login.",
    tags: ["WordPress"],
  },
  {
    src: localImg("cairo-mobility"),
    label: "Cairo Mobility District",
    href: "https://cairomobilitydistrict.com/",
    description:
      "Investment showcase for Egypt's first integrated automotive district.",
    tags: ["WordPress"],
  },
  {
    src: `${cloudFrontURL}skipspace-app.png`,
    label: "Skipspace App",
    href: "https://www.skipspace.co.uk/the-app",
    description: "Cross-platform mobile companion app for the Skipspace service.",
    tags: ["React Native"],
  },
  {
    src: `${cloudFrontURL}skipspace.png`,
    label: "Skipspace",
    href: "https://skipspace-v2.netlify.app",
    description: "Booking platform front-end for the Skipspace service.",
    tags: ["React"],
  },
  {
    src: `${cloudFrontURL}pdg.png`,
    label: "AI Product Description Generator",
    href: "https://product-description-generator-gamma.vercel.app",
    description: "AI tool that writes e-commerce product copy from a few keywords.",
    tags: ["Next.js", "AI"],
  },
  {
    src: `${cloudFrontURL}shootthemoon.png`,
    label: "Shoot The Moon",
    href: "https://www.shootthemoon.co.uk",
    description: "Brand website with bespoke design and CMS integration.",
    tags: ["WordPress"],
  },
  {
    src: `${cloudFrontURL}bcg.png`,
    label: "Digital Card Generator",
    href: "https://raman365.github.io/digital-business-card",
    description: "Build and share a personalised digital business card in seconds.",
    tags: ["React"],
  },
  {
    src: `${cloudFrontURL}dashboard.png`,
    label: "Dashboard Template",
    href: "https://raman365.github.io/mydashboard",
    description: "Responsive admin dashboard UI with reusable, themeable components.",
    tags: ["React"],
  },
  {
    src: `${cloudFrontURL}gallery.png`,
    label: "Custom Gallery Feature",
    href: "https://raman365.github.io/gallery",
    description: "Filterable image gallery with smooth lightbox interactions.",
    tags: ["JavaScript"],
  },
  {
    src: `${cloudFrontURL}pokemon-api.png`,
    label: "Pokémon API Fetch",
    href: "https://pokeapi-build-test.netlify.app",
    description: "Pokédex that fetches and renders live data from the PokéAPI.",
    tags: ["React", "API Integration"],
  },
];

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
          {!project.href && (
            <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-accent/10 text-accent border border-accent/20">
              Internal system
            </span>
          )}
        </div>
      </div>
    </>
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
    </Section>
  );
};

export default Project;
