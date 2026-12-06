import { Link } from "react-router-dom";
import Loading from "../components/Loading";
import { money } from "../lib/format";
import { useApi, usePageTitle } from "../lib/useApi";

export default function Experiences() {
  const { data, loading } = useApi("/api/services");
  usePageTitle("Experiences");
  const services = data || [];

  if (loading) return <Loading />;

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
              <img src={service.image} alt={service.name} className="frame-img" />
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
                <Link className="text-link" to="/book">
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
