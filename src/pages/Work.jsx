import GalleryExplorer from "../components/GalleryExplorer";
import Loading from "../components/Loading";
import { useApi, usePageTitle } from "../lib/useApi";

export default function Work() {
  const { data, loading } = useApi("/api/gallery");
  usePageTitle("Work");
  const items = data || [];

  if (loading) return <Loading />;

  return (
    <div className="page">
      <div className="wrap">
        <header className="page-head">
          <p className="eyebrow">The archive</p>
          <h1>Nights we kept.</h1>
          <p className="lede">
            A living edit of commissioned star photographs. Filter by the kind of sky. Open any frame for the note from the field.
          </p>
        </header>
        {items.length === 0 ? (
          <p className="quiet">The archive is empty until the studio API is running.</p>
        ) : (
          <GalleryExplorer items={items} />
        )}
      </div>
    </div>
  );
}
