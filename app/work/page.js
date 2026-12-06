import GalleryExplorer from "../../components/GalleryExplorer";
import { apiGet } from "../../lib/api";

export const dynamic = "force-dynamic";
export const metadata = { title: "Work" };

export default async function WorkPage() {
  const items = (await apiGet("/api/gallery")) || [];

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
