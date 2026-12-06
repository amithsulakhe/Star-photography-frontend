import Image from "next/image";
import Link from "next/link";
import Photograph from "../components/Photograph";
import { apiGet } from "../lib/api";
import { money } from "../lib/format";

const HERO = "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&w=2400&q=80";
const CLOSE = "https://images.unsplash.com/photo-1470813740244-df37b8c1edcb?auto=format&fit=crop&w=2000&q=80";

const CELLS = ["cell-a", "cell-b", "cell-c", "cell-d", "cell-e", "cell-f"];

const STEPS = [
  ["01", "Listen", "Where you want to stand, who is coming, and what the sky is likely to do."],
  ["02", "Scout", "Moon phase, weather, and a site that earns the drive. We say no to a pretty place with a bright horizon."],
  ["03", "Wait", "The long part, and the point. Headlamps stay low. We shoot until the night has said enough."],
  ["04", "Edit", "A small set, finished by hand, delivered as a private gallery. Then, if a frame deserves it, paper."],
];

const PLACES = ["Atacama", "Ladakh", "Iceland", "NamibRand", "Big Bend", "Isle of Skye", "Wadi Rum", "Mauna Kea"];

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const data = (await apiGet("/api/home")) || { gallery: [], services: [], testimonials: [] };
  const gallery = data.gallery || [];
  const services = data.services || [];
  const testimonials = data.testimonials || [];
  const [lead, ...rest] = testimonials;

  return (
    <>
      <section className="hero">
        <Image src={HERO} alt="The Milky Way over a dark mountain ridge" fill priority className="hero-media" />
        <div className="hero-shade" />
        <div className="hero-copy">
          <p className="eyebrow">Night studio</p>
          <h1 className="display">
            The sky,
            <br />
            <em>held still.</em>
          </h1>
          <p className="lede">
            Private star photography for travelers, couples, and collectors. We plan the moon, drive into real darkness, and stay out after the world goes quiet.
          </p>
          <div className="hero-actions">
            <Link className="btn btn--solid" href="/work">
              View the work
            </Link>
            <Link className="btn" href="/book">
              Book a night
            </Link>
          </div>
          <div className="hero-foot">
            <span>01 — Atacama Desert</span>
            <span>Moonless</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap intro-grid">
          <p className="eyebrow">The studio</p>
          <h2>Star photography for the hours most people sleep through.</h2>
          <p className="lede">
            Commissions, not workshops. A small group, a dark site, and an edit that knows when to stop. If the sky does not show, the night moves. We do not fake a galaxy.
          </p>
        </div>
        <div className="wrap">
          <ul className="stats">
            <li>
              <strong>180</strong>
              <span>nights kept in the field</span>
            </li>
            <li>
              <strong>11</strong>
              <span>dark-sky reserves</span>
            </li>
            <li>
              <strong>1</strong>
              <span>edit, finished by hand</span>
            </li>
          </ul>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Selected work</p>
            <h2>From the archive.</h2>
            <Link className="text-link" href="/work">
              All nights
            </Link>
          </div>
          {gallery.length === 0 ? (
            <p className="quiet">The archive will appear here once the studio API is running.</p>
          ) : (
            <div className="mosaic">
              {gallery.slice(0, 6).map((item, index) => (
                <div className={CELLS[index]} key={item.slug}>
                  <Photograph item={item} variant="overlay" priority={index === 0} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 10 }}>
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Experiences</p>
            <h2>Ways to spend a night.</h2>
            <Link className="text-link" href="/experiences">
              Details
            </Link>
          </div>
          {services.map((service, index) => (
            <Link className="experience-row" href="/experiences" key={service.slug}>
              <span>0{index + 1}</span>
              <h3>{service.name}</h3>
              <p>{service.summary}</p>
              <strong>From {money(service.priceFrom)}</strong>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">A night, in order</p>
            <h2>How the work actually goes.</h2>
          </div>
          <ol className="steps">
            {STEPS.map(([no, title, copy]) => (
              <li key={no}>
                <span className="step-no">{no}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {lead ? (
        <section className="section" style={{ paddingTop: 10 }}>
          <div className="wrap quote-layout">
            <blockquote>
              <p className="quote-feature">
                <span>“</span>
                {lead.quote}
                <span>”</span>
              </p>
              <footer>
                {lead.name} — {lead.detail}
              </footer>
            </blockquote>
            <div>
              {rest.map((note) => (
                <blockquote className="minor-quote" key={note.name}>
                  <p>“{note.quote}”</p>
                  <footer>
                    {note.name} — {note.detail}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <p className="eyebrow">Where the nights happen</p>
          <ul className="places">
            {PLACES.map((place) => (
              <li key={place}>{place}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="close">
        <Image src={CLOSE} alt="Stars over still water" fill className="frame-img" />
        <div className="close-shade" />
        <div className="wrap close-copy">
          <p className="eyebrow">Commissions</p>
          <h2>Tell us when the moon is gone.</h2>
          <Link className="btn btn--solid" href="/book">
            Reserve a night
          </Link>
        </div>
      </section>
    </>
  );
}
