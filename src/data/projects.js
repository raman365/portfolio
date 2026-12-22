// Project content. Edit this file to change what the Projects section
// shows; the components only handle layout.
//
// PROJECTS fields:
//   label        Project name.
//   href         Live link. Use null for private work.
//   src          Thumbnail. 800x500 WebP in public/projects/ works best.
//   description  About 25 words max. Longer detail goes in caseStudy.
//   tags         Stack shown with the project. Also builds the filters.
//   status       Optional note, e.g. "Demo", "In progress", "Internal system".
//
// Large projects at the top of the section also use:
//   featured     Set to true to show the project large.
//   large        Screenshot, 1600x1000 WebP.
//   colour       Panel colour behind the screenshot, taken from the client's site.
//   tryIt        Set to true to let visitors use the app inside the page.
//   caseStudy    Optional longer write-up, opened with the "Case study" button.
//
// Projects appear in this order. The first 6 that are not featured show
// before "Show all".

const localImg = (slug) => `${import.meta.env.BASE_URL}projects/${slug}.webp`;

export const PROJECTS = [
  {
    featured: true,
    large: localImg("shoot-the-moon-large"),
    colour: "#c9e9dc",
    label: "Shoot The Moon",
    href: "https://www.shootthemoon.co.uk/",
    description:
      "New website for Shoot The Moon, a London creative agency whose clients include Red Bull Racing and UFC. Built with Claude Code.",
    tags: ["React", "TypeScript", "Tailwind CSS"],
  },
  {
    featured: true,
    tryIt: true,
    large: localImg("slotwise-large"),
    colour: "#0f766e",
    label: "Slotwise",
    href: "https://raman365.github.io/Slotwise/",
    description:
      "Appointment booking and scheduling web app for clinics, with a calendar, booking wizard and reports. A front-end demo running on sample data.",
    // Update the stack and status here as the project moves on.
    tags: ["React", "TypeScript", "Tailwind CSS"],
    status: "Demo",
    caseStudy: {
      summary:
        "Booking and scheduling for clinics and other appointment-based businesses. It runs entirely in the browser on a generated demo clinic, behind a data layer that can move to Supabase or an API without changing the screens.",
      features: [
        "Day, week and month calendar. Drag an appointment to reschedule it, with every drop checked against the booking rules.",
        "Four-step booking wizard that only offers times that are actually free, buffers included.",
        "Public booking page. Online requests arrive as Pending for staff to confirm.",
        "Patient records, staff hours and services, plus reports worked out from the appointment data.",
      ],
      build: [
        "Screens never touch storage. All reads and writes go through one repository interface.",
        "Scheduling and report rules are plain functions with no React, unit tested with Vitest.",
        "Filters and calendar views live in the URL, so any view can be bookmarked or shared.",
        "Appointments can be moved on the calendar with the keyboard as well as the mouse.",
      ],
      stack: [
        "React 19",
        "TypeScript",
        "Tailwind CSS v4",
        "Vite",
        "Vitest",
        "Zod",
        "date-fns",
        "Recharts",
        "dnd-kit",
      ],
    },
  },
  {
    featured: true,
    large: localImg("skipspace-large"),
    colour: "#003b49",
    label: "SkipSpace",
    // TODO: confirm the best link. The older web build was at
    // https://skipspace-v2.netlify.app
    href: "https://www.skipspace.co.uk/the-app",
    description:
      "Bespoke website, admin portal, and user and security mobile apps for SkipSpace, a service designed to help councils tackle fly-tipping.",
    tags: ["React", "React Native"],
  },
  {
    featured: true,
    large: localImg("orange-door-large"),
    colour: "#b9511a",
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
    status: "Internal system",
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
    src: localImg("biotell"),
    label: "Biotell",
    href: "https://biotell.com",
    description:
      "Shopify store for a UK health and beauty brand selling liquid vitamins and supplements.",
    tags: ["Shopify", "E-commerce"],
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
    src: localImg("product-descriptions"),
    label: "AI Product Description Generator",
    href: "https://product-description-generator-gamma.vercel.app",
    description: "AI tool that writes e-commerce product copy from a few keywords.",
    tags: ["Next.js", "AI"],
  },
  {
    src: localImg("digital-card"),
    label: "Digital Card Generator",
    href: "https://raman365.github.io/digital-business-card",
    description: "Build and share a personalised digital business card in seconds.",
    tags: ["React"],
  },
  {
    src: localImg("dashboard-template"),
    label: "Dashboard Template",
    href: "https://raman365.github.io/mydashboard",
    description: "Responsive admin dashboard UI with reusable, themeable components.",
    tags: ["React"],
  },
  {
    src: localImg("gallery"),
    label: "Custom Gallery Feature",
    href: "https://raman365.github.io/gallery",
    description: "Filterable image gallery with smooth lightbox interactions.",
    tags: ["JavaScript"],
  },
  {
    src: localImg("pokemon-api"),
    label: "Pokémon API Fetch",
    href: "https://pokeapi-build-test.netlify.app",
    description: "Pokédex that fetches and renders live data from the PokéAPI.",
    tags: ["React", "API Integration"],
  },
];

// Sites I support or maintain. Shown as a list under the projects.
export const CLIENT_SITES = [
  {
    label: "Harrow School Enterprises",
    href: "https://harrowschoolenterprises.com/",
    note: "WordPress and Elementor, ongoing support.",
  },
  {
    label: "Guardians Studios",
    // TODO: confirm which Guardians Studios URL to link.
    href: "https://hampstead.guardians-studios.com/",
    note: "React site built with Lovable, deployed with GitHub Actions.",
  },
  {
    label: "En Route",
    href: "https://en-route.com/",
    note: "WordPress and Elementor maintenance and security fixes.",
  },
];
