import { Link } from "react-router-dom";
import { usePageTitle } from "../lib/useApi";

export default function NotFound() {
  usePageTitle("Off the map");

  return (
    <div className="page">
      <div className="wrap not-found">
        <p className="eyebrow">Off the map</p>
        <h1>This frame is not in the archive.</h1>
        <Link className="btn" to="/work">
          Return to the work
        </Link>
      </div>
    </div>
  );
}
