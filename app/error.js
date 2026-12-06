"use client";

export default function Error({ reset }) {
  return (
    <div className="page">
      <div className="wrap not-found">
        <p className="eyebrow">Something dimmed</p>
        <h1>The page did not come up.</h1>
        <button className="btn" type="button" onClick={() => reset()}>
          Try again
        </button>
      </div>
    </div>
  );
}
