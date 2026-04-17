"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import CartIcon from "./CartIcon";

const links = [
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="bg-[#fdf2f4] border-b border-[#F4B8C1]/60 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">

        {/* Logo — Great Vibes script in gold */}
        <Link href="/" className="flex-shrink-0 flex flex-col leading-none" onClick={() => setMenuOpen(false)}>
          <span
            className="text-[1.85rem] leading-none text-[#C9A84C]"
            style={{ fontFamily: "'Great Vibes', cursive" }}
          >
            Carts &amp; Charm
          </span>
          <span className="text-[9px] tracking-[0.22em] text-[#7a6e6e] uppercase mt-0.5">
            Peachtree City, GA
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map(({ href, label }) => {
            const active = pathname === href || (href !== "/" && pathname.startsWith(href));
            return (
              <Link
                key={href}
                href={href}
                className={[
                  "text-sm tracking-wide transition-colors duration-200 relative group",
                  active ? "text-[#C9A84C]" : "text-[#3a3a3a] hover:text-[#C9A84C]",
                ].join(" ")}
              >
                {label}
                <span
                  className={[
                    "absolute -bottom-0.5 left-0 h-px bg-[#C9A84C] transition-all duration-300",
                    active ? "w-full" : "w-0 group-hover:w-full",
                  ].join(" ")}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right side — cart + hamburger */}
        <div className="flex items-center gap-3">
          <CartIcon />
          <button
            className="md:hidden p-1.5 -mr-1 text-[#3a3a3a] hover:text-[#C9A84C] transition-colors"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <svg
              className="w-5 h-5 transition-transform duration-200"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              viewBox="0 0 24 24"
            >
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile drawer — smooth grid-rows transition */}
      <div className={`nav-drawer md:hidden ${menuOpen ? "open" : ""}`}>
        <nav className="nav-drawer-inner bg-[#fdf2f4] border-t border-[#F4B8C1]/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-col">
            {links.map(({ href, label }) => {
              const active = pathname === href || (href !== "/" && pathname.startsWith(href));
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className={[
                    "py-3 text-sm tracking-wide border-b border-[#F4B8C1]/30 last:border-0 transition-colors duration-150",
                    active ? "text-[#C9A84C] font-semibold" : "text-[#3a3a3a] hover:text-[#C9A84C]",
                  ].join(" ")}
                >
                  {label}
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </header>
  );
}
