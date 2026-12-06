import { Link } from "react-router-dom";
import { categoryLabel } from "../lib/format";

export default function Photograph({ item, variant = "catalog" }) {
  return (
    <article className={`shot shot--${variant}`}>
      <Link to={`/work/${item.slug}`}>
        <span className={`frame frame--${item.frame || "wide"}`}>
          <img src={item.image} alt={item.title} className="frame-img" />
        </span>
        <span className="shot-meta">
          <span>
            <strong>{item.title}</strong>
            <small>{item.location}</small>
          </span>
          <em>{categoryLabel(item.category)}</em>
        </span>
      </Link>
    </article>
  );
}
