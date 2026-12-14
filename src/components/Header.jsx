import { useState, useEffect } from "react";
import { site } from "../data/site";

function scrollToId(e, id) {
  e.preventDefault();
  const el = document.getElementById(id);
  if (!el) return;
  const headerHeight = document.querySelector("header")?.offsetHeight || 80;
  const y = el.getBoundingClientRect().top + window.scrollY - headerHeight;
  window.scrollTo({ top: y, behavior: "smooth" });
}

function Logo() {
  return (
    <div className="relative w-10 h-10 shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-canvas to-memoir-light border-2 border-ink/10 shadow-sm" />
      <div className="absolute inset-1 rounded-full border border-memoir-blue/20" />
      <span className="relative font-serif text-lg text-ink tracking-tighter pl-0.5">
        DT
      </span>
    </div>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-500 border-b ${
        scrolled
          ? "bg-canvas/85 backdrop-blur-lg border-border/60 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.03)]"
          : "bg-transparent border-transparent py-6"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo + Brand */}
        <a
          href="#home"
          onClick={(e) => scrollToId(e, "home")}
          className="flex items-center gap-4 group"
        >
          <Logo />
          <div className="flex flex-col">
            <span className="font-serif text-xl md:text-2xl text-ink tracking-tight leading-none group-hover:text-memoir-blue transition-colors">
              {site.name}
            </span>
            <span className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-ink-light/70 mt-1">
              Author & Educator
            </span>
          </div>
        </a>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          {[
            {
              label: "Home",
              id: "home",
              hoverColor: "group-hover:text-ink",
              underlineColor: "bg-ink",
            },
            {
              label: "Memoir",
              id: "nine-ways",
              hoverColor: "group-hover:text-memoir-blue",
              underlineColor: "bg-memoir-blue",
            },
            {
              label: "Fantasy",
              id: "land-of-crystals",
              hoverColor: "group-hover:text-fantasy-gold",
              underlineColor: "bg-fantasy-gold",
            },
            {
              label: "About",
              id: "about",
              hoverColor: "group-hover:text-ink",
              underlineColor: "bg-ink",
            },
            {
              label: "Contact",
              id: "contact",
              hoverColor: "group-hover:text-ink",
              underlineColor: "bg-ink",
            },
          ].map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => scrollToId(e, item.id)}
              className={`group relative text-sm font-semibold tracking-wide text-ink-light transition-colors py-2 ${item.hoverColor}`}
            >
              {item.label}
              {/* Dynamic Underline */}
              <span
                className={`absolute left-0 bottom-0 w-full h-[2px] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left ${item.underlineColor}`}
              />
            </a>
          ))}
        </nav>

        {/* Mobile Menu Button (Visual only for now, you can add a drawer later) */}
        <button className="md:hidden text-ink focus:outline-none">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>
    </header>
  );
}
