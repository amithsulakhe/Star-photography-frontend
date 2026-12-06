import Image from "next/image";
import Link from "next/link";
import { categoryLabel } from "../lib/format";

export default function Photograph({ item, variant = "catalog", priority = false }) {
  return (
    <article className={`shot shot--${variant}`}>
      <Link href={`/work/${item.slug}`}>
        <span className={`frame frame--${item.frame || "wide"}`}>
          <Image
            src={item.image}
            alt={item.title}
            fill
            priority={priority}
            sizes={variant === "overlay" ? "(max-width: 800px) 100vw, 60vw" : "(max-width: 800px) 100vw, 33vw"}
            className="frame-img"
          />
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
