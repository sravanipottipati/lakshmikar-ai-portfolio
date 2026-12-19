"use client";

import { useEffect, useState } from "react";

const links = [
  ["About", "about"],
  ["Experience", "experience"],
  ["Expertise", "expertise"],
  ["Research & Publications", "publications"],
  ["News & Recognition", "recognition"],
  ["Contact", "contact"],
];

export default function DesktopNavigation() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const update = () => {
      let current = "";
      for (const [, id] of links) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top < window.innerHeight * 0.35) current = id;
      }
      const atEnd =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 4;
      setActive(atEnd ? "contact" : current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className="site-header">
      <div className="wrap">
        <a href="#home" className="brand">
          LR.
        </a>
        <nav aria-label="Main navigation">
          {links.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
