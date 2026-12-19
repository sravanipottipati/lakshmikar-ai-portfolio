"use client";

import { useState } from "react";

const links = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Expertise", "#expertise"],
  ["Research & Publications", "#publications"],
  ["News & Recognition", "#recognition"],
  ["Contact", "#contact"],
];

export default function MobileNavigation() {
  const [open, setOpen] = useState(false);

  return (
    <div className="sticky top-0 z-50 border-b border-[#e3e9ec] bg-white lg:hidden">
      <div className="flex items-center justify-between gap-2 px-4 py-3">
        <a href="#home" className="shrink-0 text-xl font-semibold tracking-tight text-[#14212b]">
          LR.
        </a>

        <div className="flex items-center gap-2">
          <a
            href="mailto:lakshmikarpolamreddy@gmail.com"
            className="whitespace-nowrap rounded-full border border-[#b9c8ce] px-4 py-2.5 text-sm font-medium text-[#14212b] transition hover:border-[#0b6e82]"
          >
            Get in touch ↗
          </a>

          <button
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation-links"
          onClick={() => setOpen(!open)}
          className="flex items-center gap-2 whitespace-nowrap rounded-full border border-[#b9c8ce] px-4 py-2.5 text-sm font-medium text-[#14212b] transition hover:border-[#0b6e82]"
        >
          <span>{open ? "Close" : "Menu"}</span>
          <span aria-hidden="true">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-navigation-links"
          aria-label="Mobile navigation"
          className="grid gap-1 border-t border-[#e3e9ec] px-4 py-3"
        >
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-base font-medium text-[#14212b] transition hover:bg-[#f3f8f9] hover:text-[#0b6e82]"
            >
              {label}
            </a>
          ))}
        </nav>
      )}
    </div>
  );
}
