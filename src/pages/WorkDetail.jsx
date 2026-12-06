import { Link, useParams } from "react-router-dom";
import Loading from "../components/Loading";
import NotFound from "./NotFound";
import { categoryLabel } from "../lib/format";
import { useApi, usePageTitle } from "../lib/useApi";

export default function WorkDetail() {
  const { slug } = useParams();
  const { data, loading } = useApi(slug ? `/api/gallery/${slug}` : null);
  usePageTitle(data?.item?.title || (loading ? "Photograph" : "Off the map"));

  if (loading) return <Loading />;
  if (!data?.item) return <NotFound />;

  const { item, prev, next } = data;

  return (
    <div className="page">
      <div className="wrap detail">
        <div className={`frame frame--${item.frame || "wide"}`}>
          <img src={item.image} alt={item.title} className="frame-img" />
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
            <Link className="text-link" to="/book">
              Commission a night like this
            </Link>
          </p>
        </div>
      </div>
      <div className="wrap pager">
        {prev ? (
          <Link to={`/work/${prev.slug}`}>
            <small>Previous</small>
            <strong>{prev.title}</strong>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/work/${next.slug}`}>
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
