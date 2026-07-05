"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Arrow } from "./ui";
import logo from "@/public/photos/logo.jpg";

const NAV = [
  { href: "#bikes", label: "Motorcycles" },
  { href: "#atv", label: "ATV & UTV" },
  { href: "#power", label: "Power Equipment" },
  { href: "#gear", label: "Gear & Parts" },
  { href: "#workshop", label: "Service" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <a href="tel:+61355723559" aria-label="Call MNA Moto Supplies">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.2.4 2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.3 1z" />
            </svg>
            (03) 5572 3559
          </a>
          <div className="tb-right">
            <span>38–40 Thompson St, Hamilton VIC</span>
            <a href="https://instagram.com/mna_moto_supplies">@mna_moto_supplies</a>
          </div>
        </div>
      </div>

      <header className={scrolled ? "scrolled" : ""}>
        <div className="wrap">
          <nav className="nav">
            <Link className="logo" href="#top" aria-label="MNA Moto Supplies home">
              <Image src={logo} alt="MNA Moto Supplies" height={34} priority />
            </Link>
            <div className="navlinks">
              {NAV.map((n) => (
                <a key={n.href} href={n.href}>
                  {n.label}
                </a>
              ))}
            </div>
            <a className="navcta" href="#contact">
              Book a Service <Arrow />
            </a>
            <button
              className="burger"
              aria-label="Menu"
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              <span />
              <span />
              <span />
            </button>
          </nav>
        </div>
      </header>

      <div className={`mobile-menu${open ? " open" : ""}`}>
        {NAV.map((n) => (
          <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
            {n.label}
          </a>
        ))}
        <a href="#contact" onClick={() => setOpen(false)}>
          Contact
        </a>
        <a className="navcta" href="#contact" onClick={() => setOpen(false)}>
          Book a Service
        </a>
      </div>
    </>
  );
}
