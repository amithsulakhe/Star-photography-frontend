import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page">
      <div className="wrap not-found">
        <p className="eyebrow">Off the map</p>
        <h1>This frame is not in the archive.</h1>
        <Link className="btn" href="/work">
          Return to the work
        </Link>
      </div>
    </div>
  );
}
