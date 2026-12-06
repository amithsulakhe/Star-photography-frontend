"use client";

import { useMemo, useState } from "react";
import Photograph from "./Photograph";
import { FILTERS } from "../lib/format";

export default function GalleryExplorer({ items }) {
  const [filter, setFilter] = useState("all");
  const visible = useMemo(
    () => (filter === "all" ? items : items.filter((item) => item.category === filter)),
    [filter, items]
  );

  return (
    <div>
      <div className="filters" role="tablist" aria-label="Filter the archive">
        {FILTERS.map((entry) => (
          <button
            key={entry.id}
            type="button"
            className={filter === entry.id ? "filter is-on" : "filter"}
            onClick={() => setFilter(entry.id)}
          >
            {entry.label}
          </button>
        ))}
      </div>
      {visible.length === 0 ? (
        <p className="quiet">Nothing in this sky yet.</p>
      ) : (
        <div className="catalog">
          {visible.map((item) => (
            <Photograph key={item.slug} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
