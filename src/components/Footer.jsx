import React from "react";

const Footer = () => {
  return (
    <footer className="-mt-px bg-ink text-white/70">
      <div className="shell flex flex-wrap items-center justify-between gap-4 border-t border-white/15 py-7">
        <p>© {new Date().getFullYear()} Raman Oraha</p>
        <a href="#home" className="link hover:text-white">Back to top</a>
      </div>
    </footer>
  );
};

export default Footer;
