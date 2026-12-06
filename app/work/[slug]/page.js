import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { apiGet } from "../../../lib/api";
import { categoryLabel } from "../../../lib/format";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = await apiGet(`/api/gallery/${slug}`);
  return { title: data?.item?.title || "Photograph" };
}

export default async function WorkDetailPage({ params }) {
  const { slug } = await params;
  const data = await apiGet(`/api/gallery/${slug}`);
  if (!data?.item) notFound();
  const { item, prev, next } = data;

  return (
    <div className="page">
      <div className="wrap detail">
        <div className={`frame frame--${item.frame || "wide"}`}>
          <Image
            src={item.image}
            alt={item.title}
            fill
            priority
            sizes="(max-width: 900px) 100vw, 62vw"
            className="frame-img"
          />
        </div>
        <div className="detail-copy">
          <p className="eyebrow">{categoryLabel(item.category)}</p>
          <h1>{item.title}</h1>
          <ul className="meta-list">
            <li>
              <span>Place</span>
              <strong>{item.location}</strong>
            </li>
            <li>
              <span>Year</span>
              <strong>{item.year}</strong>
            </li>
            <li>
              <span>Note</span>
              <strong>{item.caption}</strong>
            </li>
          </ul>
          <p className="story">{item.story}</p>
          <p>
            <Link className="text-link" href="/book">
              Commission a night like this
            </Link>
          </p>
        </div>
      </div>
      <div className="wrap pager">
        {prev ? (
          <Link href={`/work/${prev.slug}`}>
            <small>Previous</small>
            <strong>{prev.title}</strong>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/work/${next.slug}`}>
            <small>Next</small>
            <strong>{next.title}</strong>
          </Link>
        ) : (
          <span />
        )}
      </div>
    </div>
  );
}
