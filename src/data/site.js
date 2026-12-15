// Single source of truth for links/contact used across components.

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#portfolio" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const CONTACT = {
  email: "ramanoraha1@hotmail.co.uk",
  phone: "+447949865915",
  phoneDisplay: "07949 865915",
  linkedin: "https://www.linkedin.com/in/raman-oraha-ba3544232/",
  github: "https://github.com/raman365",
  // Optional: drop in a Calendly URL to enable the "Book a call" button.
  calendly: "",
};

// The "Download CV" button only shows when public/cv.pdf exists at build
// time (see vite.config.js), so the live site never links to a missing
// file. Restart `npm run dev` after adding the file.
export const CV = {
  available: __HAS_CV__,
  href: `${import.meta.env.BASE_URL}cv.pdf`,
  fileName: "Raman-Oraha-CV.pdf",
};
