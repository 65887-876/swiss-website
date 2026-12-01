"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { href: "#solutions", label: "Solutions" },
  { href: "#programme", label: "Programme" },
  { href: "#experts", label: "Experts" },
  { href: "#conditions", label: "Conditions" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setLight(window.scrollY > 520);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        light
          ? "border-b border-brand-surface bg-white/95 shadow-sm backdrop-blur-md"
          : "border-b border-transparent bg-brand-dark/40 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-6">
        <Link href="/" className="shrink-0">
          <Image
            src="https://www.advisoryboard.ch/wp-content/uploads/2025/01/logo-light-768x231.png"
            alt="The Advisory Board"
            width={150}
            height={45}
            className="h-9 w-auto sm:h-10"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm font-medium transition ${
                light ? "text-brand-text hover:text-brand-0" : "text-white/85 hover:text-white"
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#candidature"
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
              light
                ? "bg-brand-cta text-white hover:brightness-110"
                : "bg-white text-black hover:bg-brand-cta hover:text-white"
            }`}
          >
            Candidater — 7 places
          </a>
        </nav>

        <button
          type="button"
          className={`rounded-lg p-2 lg:hidden ${light ? "text-brand-text" : "text-white"}`}
          aria-label="Menu"
          onClick={() => setOpen(!open)}
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className={`border-t px-5 py-4 lg:hidden ${light ? "border-brand-surface bg-white" : "border-line bg-brand-dark"}`}>
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`block py-2.5 text-sm font-medium ${light ? "text-brand-text" : "text-white"}`}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#candidature"
            className="mt-3 block rounded-full bg-brand-cta py-3 text-center text-sm font-semibold text-white"
            onClick={() => setOpen(false)}
          >
            Candidater
          </a>
        </div>
      )}
    </header>
  );
}