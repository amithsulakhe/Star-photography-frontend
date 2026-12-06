import Image from "next/image";
import Link from "next/link";
import { apiGet } from "../../lib/api";
import { money } from "../../lib/format";

export const dynamic = "force-dynamic";
export const metadata = { title: "Experiences" };

export default async function ExperiencesPage() {
  const services = (await apiGet("/api/services")) || [];

  return (
    <div className="page">
      <div className="wrap">
        <header className="page-head">
          <p className="eyebrow">Experiences</p>
          <h1>Ways to spend a night.</h1>
          <p className="lede">
            Travel is quoted before a deposit. A thirty percent retainer holds the moon phase. If weather closes the sky, the night is moved, not lost.
          </p>
        </header>
        {services.length === 0 ? <p className="quiet">Experiences will appear once the studio API is running.</p> : null}
        {services.map((service, index) => (
          <article className={`exp ${index % 2 ? "exp--flip" : ""}`} key={service.slug}>
            <div className="exp-media frame frame--wide">
              <Image src={service.image} alt={service.name} fill sizes="(max-width: 900px) 100vw, 50vw" className="frame-img" />
            </div>
            <div className="exp-copy">
              <p className="kicker">{service.kicker}</p>
              <h2>{service.name}</h2>
              <p className="lede">{service.description}</p>
              <p className="price">From {money(service.priceFrom)}</p>
              <p className="kicker" style={{ display: "block", marginTop: 8 }}>
                {service.duration}
              </p>
              <ul className="includes">
                {service.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p>
                <Link className="text-link" href="/book">
                  Request this night
                </Link>
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
