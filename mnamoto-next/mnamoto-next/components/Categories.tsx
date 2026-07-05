import { Arrow } from "./ui";

const CATS = [
  {
    id: "bikes",
    k: "GASGAS · YCF",
    h: "Motocross & Enduro",
    p: "MX, enduro and cross-country bikes, plus fun bikes for the kids.",
    cta: "View bikes",
    href: "#",
  },
  {
    id: "atv",
    k: "CFMOTO",
    h: "ATV & UTV",
    p: "Quads and side-by-sides built for real farm work and rough country.",
    cta: "View ATVs",
    href: "#",
  },
  {
    id: "power",
    k: "GRAVELY · ECHO · MASPORT",
    h: "Power Equipment",
    p: "Ride-ons, push mowers, chainsaws, line trimmers & zero-turns.",
    cta: "View equipment",
    href: "#",
  },
  {
    k: "FOX · THOR · 100%",
    h: "Riding Gear",
    p: "Helmets, boots, goggles and jerseys from the brands riders trust.",
    cta: "Shop gear",
    href: "#gear",
  },
  {
    k: "RHK · FMF · MOTOREX",
    h: "Parts & Oil",
    p: "Spares, 4-stroke oil, exhausts and consumables for every brand.",
    cta: "Find parts",
    href: "#gear",
  },
  {
    k: "All brands",
    h: "Service Department",
    p: "Skilled mechanics, quick turnaround, and on-farm pickup.",
    cta: "Book in",
    href: "#workshop",
  },
];

export default function Categories() {
  return (
    <section className="pad" id="range">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="eyebrow">The Range</span>
            <h2 style={{ marginTop: 16 }}>
              Everything that runs on two wheels, four wheels or a full tank.
            </h2>
          </div>
          <p className="lede">
            From race-ready GASGAS to the mower that keeps the home block tidy —
            stocked, serviced and backed locally.
          </p>
        </div>
        <div className="cat-grid">
          {CATS.map((c, i) => (
            <a className="cat rise" id={c.id} key={c.h} href={c.href} style={{ transitionDelay: `${i * 40}ms` }}>
              <div>
                <span className="k">{c.k}</span>
                <h3>{c.h}</h3>
                <p>{c.p}</p>
              </div>
              <span className="go">
                {c.cta} <Arrow />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
