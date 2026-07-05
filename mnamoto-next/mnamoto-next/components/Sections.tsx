import Image from "next/image";
import { Arrow } from "./ui";
import logo from "@/public/photos/logo.jpg";
import ycf from "@/public/photos/ycf-paddock.jpg";
import parts from "@/public/photos/parts-wall-rhk.jpg";
import boots from "@/public/photos/gear-boots-wall.jpg";
import helmets from "@/public/photos/gear-helmets-goggles.jpg";
import jerseys from "@/public/photos/thor-jerseys.jpg";
import power from "@/public/photos/power-equipment-counter.jpg";

export function Showcase() {
  return (
    <section className="showcase pad">
      <div className="wrap">
        <div className="feat">
          <div className="feat-media rise">
            <Image
              src={ycf}
              alt="2026 Sunday X 124SE fun bike parked in a paddock overlooking rolling hills"
              sizes="(max-width: 820px) 100vw, 55vw"
              placeholder="blur"
            />
            <span className="tag">New release · 2026</span>
          </div>
          <div className="rise">
            <span className="eyebrow">Fresh in-store</span>
            <h3>Sunday X 124SE</h3>
            <p>
              The 2026 YCF Sunday range has landed — the perfect first serious ride,
              in four factory colours.
            </p>
            <ul className="list">
              <li>124cc four-stroke, MX-ready straight off the floor</li>
              <li>Yellow, Blue, Green &amp; Red — all in stock now</li>
              <li>Set up and pre-delivered by our own workshop</li>
            </ul>
            <a className="btn btn-red" href="#bikes">
              See all four colours — $3,299 <Arrow size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const USP = [
  { b: "On-farm", s: "Pickup & drop-off service" },
  { b: "All brands", s: "Kawasaki, Can-Am, Honda, CFMOTO & more" },
  { b: "Fast", s: "Turnaround that respects farm urgency" },
  { b: "Full-service", s: "Engine, ATV, SXS & dirt-bike repair" },
];

export function Workshop() {
  return (
    <section className="work pad" id="workshop">
      <div className="wrap">
        <div className="work-grid">
          <div className="rise">
            <span className="eyebrow">Service Department</span>
            <h2>The workshop that comes to the farm.</h2>
            <p>
              Harvest, shearing, spraying — some jobs don&apos;t wait for a workshop
              slot. Our trained mechanics service every brand, and we&apos;ll pick up
              and drop off your bike, quad or mower on-farm across the Hamilton region.
            </p>
            <div className="usp">
              {USP.map((u) => (
                <div key={u.b}>
                  <b>{u.b}</b>
                  <small>{u.s}</small>
                </div>
              ))}
            </div>
            <a className="btn btn-red" href="#contact" style={{ marginTop: 30 }}>
              Schedule your service <Arrow size={15} />
            </a>
          </div>
          <div className="work-media rise">
            <Image
              src={parts}
              alt="RHK parts wall inside the MNA Moto workshop with dirt bikes in the showroom beyond"
              sizes="(max-width: 820px) 100vw, 50vw"
              placeholder="blur"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

const TILES = [
  { img: boots, k: "Fox · Alpinestars", h: "Boots & Helmets", alt: "Wall of Fox motocross boots and helmets in-store", href: "#" },
  { img: helmets, k: "100% · Thor", h: "Goggles", alt: "Thor and 100% helmets and MX goggles on the shelf", href: "#" },
  { img: jerseys, k: "Thor", h: "Jerseys", alt: "Rack of Thor motocross jerseys in-store", href: "#" },
  { img: parts, k: "RHK · FMF", h: "Spare Parts", alt: "RHK spare parts wall", href: "#" },
  { img: power, k: "Greenworks · Oregon", h: "Power Gear", alt: "Greenworks power equipment and service counter", href: "#power" },
];

export function Gear() {
  return (
    <section className="pad" id="gear">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="eyebrow">Gear &amp; Parts</span>
            <h2 style={{ marginTop: 16 }}>Kitted out from helmet to footpeg.</h2>
          </div>
          <p className="lede">
            Walk in and gear up. Fox, Thor and 100% on the shelf, RHK and FMF parts
            on the wall, Motorex oil on tap.
          </p>
        </div>
        <div className="gear-grid rise">
          {TILES.map((t) => (
            <a className="gtile" href={t.href} key={t.h}>
              <Image src={t.img} alt={t.alt} fill sizes="(max-width: 760px) 50vw, 33vw" placeholder="blur" />
              <div className="cap">
                <span className="k">{t.k}</span>
                <h4>{t.h}</h4>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Band() {
  return (
    <section className="band" id="contact">
      <div className="pad wrap">
        <span className="eyebrow">Drop in or get in touch</span>
        <h2 style={{ marginTop: 16 }}>Come see us on Thompson Street.</h2>
        <p>
          Open in the heart of Hamilton — bikes on the floor, gear on the wall, and a
          workshop out the back. Call ahead or just walk in.
        </p>
        <div className="band-actions">
          <a className="btn" href="tel:+61355723559">Call (03) 5572 3559</a>
          <a className="btn line" href="mailto:sales@mnamoto.com.au">
            sales@mnamoto.com.au
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div className="brandcol">
            <Image src={logo} alt="MNA Moto Supplies" height={30} />
            <p>
              Motorcycles, ATVs, lawnmowers and outdoor power equipment — Hamilton&apos;s
              one-stop shop for regional Victoria since day one.
            </p>
          </div>
          <div>
            <h5>Shop</h5>
            <a href="#bikes">Motorcycles</a>
            <a href="#atv">ATV &amp; UTV</a>
            <a href="#power">Power Equipment</a>
            <a href="#gear">Gear &amp; Parts</a>
          </div>
          <div>
            <h5>Company</h5>
            <a href="#workshop">Service Department</a>
            <a href="#contact">Contact</a>
            <a href="#">News</a>
            <a href="https://instagram.com/mna_moto_supplies">Instagram</a>
          </div>
          <div className="contact">
            <h5>Visit</h5>
            <p style={{ lineHeight: 1.9 }}>
              <b>MNA Moto Supplies</b>
              <br />
              38–40 Thompson Street
              <br />
              Hamilton, VIC, Australia
              <br />
              <br />
              <b>P</b> (03) 5572 3559
              <br />
              <b>E</b> sales@mnamoto.com.au
            </p>
          </div>
        </div>
        <div className="footbar">
          <span>© 2026 MNA Moto Supplies. All rights reserved.</span>
          <span>Authorised dealer · CFMOTO · GASGAS · YCF</span>
        </div>
      </div>
    </footer>
  );
}
