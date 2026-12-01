"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { href: "#experience", label: "Expérience" },
  { href: "#programme", label: "Programme" },
  { href: "#equipe", label: "Experts" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "border-b border-line bg-paper/85 shadow-sm backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-5 lg:px-10">
        <Link
          href="/"
          className={`font-serif text-xl tracking-[0.02em] transition lg:text-2xl ${
            scrolled ? "text-ink" : "text-white"
          }`}
        >
          The Advisory <span className="italic text-gold">Board</span>
        </Link>

        <nav className="hidden items-center gap-10 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-[13px] font-medium uppercase tracking-[0.12em] transition ${
                scrolled ? "text-ink-soft hover:text-ink" : "text-white/70 hover:text-white"
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#candidature"
            className={`rounded-full px-6 py-2.5 text-[13px] font-semibold uppercase tracking-wider transition ${
              scrolled
                ? "bg-charcoal text-paper hover:bg-charcoal-soft"
                : "bg-white text-charcoal hover:bg-gold"
            }`}
          >
            Candidater
          </a>
        </nav>

        <button
          type="button"
          className={`p-2 lg:hidden ${scrolled ? "text-ink" : "text-white"}`}
          aria-label="Menu"
          onClick={() => setOpen(!open)}
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.25}>
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-paper px-6 py-5 lg:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="block py-2.5 text-sm font-medium uppercase tracking-widest text-ink-soft"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#candidature"
            className="mt-4 block rounded-full bg-charcoal py-3.5 text-center text-sm font-semibold text-paper"
            onClick={() => setOpen(false)}
          >
            Candidater
          </a>
        </div>
      )}
    </header>
  );
}