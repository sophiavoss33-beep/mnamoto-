"use client";

import { useEffect, useState, useCallback } from "react";
import Image, { StaticImageData } from "next/image";
import { Arrow } from "./ui";
import showroom from "@/public/photos/showroom-gasgas.jpg";
import partsWall from "@/public/photos/parts-wall-rhk.jpg";
import bootsWall from "@/public/photos/gear-boots-wall.jpg";
import ycf from "@/public/photos/ycf-paddock.jpg";
import power from "@/public/photos/power-equipment-counter.jpg";

const BRANDS = ["CFMOTO", "GASGAS", "YCF", "GRAVELY", "ECHO", "GREENWORKS"];

type Slide = { src: StaticImageData; alt: string };

const SLIDES: Slide[] = [
  { src: showroom, alt: "MNA Moto Supplies showroom floor with CFMOTO UTVs and GASGAS enduro bikes" },
  { src: bootsWall, alt: "Wall of Fox motocross boots and helmets in-store" },
  { src: partsWall, alt: "RHK parts wall with dirt bikes lined up in the showroom" },
  { src: ycf, alt: "YCF fun bike out in the Hamilton landscape" },
  { src: power, alt: "Greenworks outdoor power equipment and service counter" },
];

const INTERVAL = 5000;

export default function Hero() {
  const [entered, setEntered] = useState(false);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const go = useCallback(
    (dir: number) => setCurrent((c) => (c + dir + SLIDES.length) % SLIDES.length),
    []
  );
  const goTo = useCallback((i: number) => setCurrent(i), []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => go(1), INTERVAL);
    return () => clearInterval(id);
  }, [paused, go]);

  return (
    <section
      className={`hero${entered ? " in" : ""}`}
      id="hero"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="hero-media">
        {SLIDES.map((s, i) => (
          <div
            key={i}
            className={`hero-slide${i === current ? " active" : ""}`}
            aria-hidden={i !== current}
          >
            <Image
              src={s.src}
              alt={s.alt}
              fill
              priority={i === 0}
              sizes="100vw"
              placeholder="blur"
            />
          </div>
        ))}
      </div>

      <button className="hero-arrow left" aria-label="Previous image" onClick={() => go(-1)}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
          <path d="M15 6l-6 6 6 6" />
        </svg>
      </button>
      <button className="hero-arrow right" aria-label="Next image" onClick={() => go(1)}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
          <path d="M9 6l6 6-6 6" />
        </svg>
      </button>

      <div className="hero-inner">
        <div className="wrap">
          <span className="eyebrow">Hamilton, Victoria · Est. dealership</span>
          <h1>
            Built for the <em>bush</em>, the track &amp; the back paddock.
          </h1>
          <p>
            One local shop for motorcycles, ATVs, side-by-sides and outdoor power
            equipment — with a workshop that comes to your farm when harvest can&apos;t
            wait.
          </p>
          <div className="hero-actions">
            <a className="btn btn-red" href="#range">
              Explore the range <Arrow size={15} />
            </a>
            <a className="btn btn-ghost" href="#workshop">
              Our workshop
            </a>
          </div>

          <div className="hero-dots" role="tablist" aria-label="Choose slide">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                className={`hero-dot${i === current ? " active" : ""}`}
                aria-label={`Go to slide ${i + 1}`}
                aria-selected={i === current}
                role="tab"
                onClick={() => goTo(i)}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="hero-strip">
        <div className="wrap">
          <div>
            <span className="lbl">On-farm</span>
            <br />
            <b>Pickup &amp; drop-off</b>
          </div>
          <div className="brands" aria-label="Brands stocked">
            {BRANDS.map((b) => (
              <span key={b}>{b}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
