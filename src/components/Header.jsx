import React, { useEffect, useState } from "react";
import Icon from "./Icon";
import { CV, NAV_LINKS } from "../data/site";

const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showName, setShowName] = useState(false);

  // Clear over the amber hero, white once the page moves.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The hero already says the name in large type, so the header only shows
  // it once that has scrolled away.
  useEffect(() => {
    const heading = document.querySelector("#home h1");
    if (!heading) return;
    const observer = new IntersectionObserver(
      ([entry]) => setShowName(!entry.isIntersecting),
      { rootMargin: "-64px 0px 0px 0px" }
    );
    observer.observe(heading);
    return () => observer.disconnect();
  }, []);

  // Close the mobile menu on Escape and lock body scroll while it's open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
        scrolled || open ? "border-line bg-white" : "border-transparent"
      }`}
    >
      <div className="shell flex h-16 items-center justify-between lg:h-20">
        <a
          href="#home"
          className={`display text-lg transition-opacity duration-200 ${
            showName || open ? "" : "invisible opacity-0"
          }`}
          onClick={() => setOpen(false)}
        >
          Raman Oraha
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-medium underline-offset-8 hover:underline hover:decoration-2"
                >
                  {link.label}
                </a>
              </li>
            ))}
            {CV.available && (
              <li>
                <a href={CV.href} download={CV.fileName} className="btn btn-dark !py-2.5">
                  CV <Icon name="download" size={16} />
                </a>
              </li>
            )}
          </ul>
        </nav>

        <button
          type="button"
          className="-mr-2 p-2 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} size={26} />
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="h-[calc(100dvh-4rem)] overflow-y-auto bg-white md:hidden"
        >
          <ul className="shell py-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href} className="border-b border-line">
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="display block py-5 text-3xl"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;
