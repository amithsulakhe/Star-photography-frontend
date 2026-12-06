import { useEffect } from "react";
import DeskPanel from "../components/DeskPanel";
import { usePageTitle } from "../lib/useApi";

export default function Desk() {
  usePageTitle("Studio desk");

  useEffect(() => {
    let meta = document.querySelector('meta[name="robots"]');
    const created = !meta;
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "robots");
      document.head.appendChild(meta);
    }
    const previous = meta.getAttribute("content");
    meta.setAttribute("content", "noindex, nofollow");
    return () => {
      if (created) meta.remove();
      else if (previous) meta.setAttribute("content", previous);
      else meta.removeAttribute("content");
    };
  }, []);

  return (
    <div className="page">
      <div className="wrap">
        <DeskPanel />
      </div>
    </div>
  );
}
