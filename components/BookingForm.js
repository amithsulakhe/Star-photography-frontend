"use client";

import { useState } from "react";
import { API_URL } from "../lib/api";

export default function BookingForm({ services }) {
  const [done, setDone] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(event) {
    event.preventDefault();
    setError("");
    setPending(true);
    const payload = Object.fromEntries(new FormData(event.currentTarget).entries());

    try {
      const response = await fetch(`${API_URL}/api/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.message || "The reservation did not go through.");
      setDone(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setPending(false);
    }
  }

  if (done) {
    return (
      <div className="thanks">
        <p className="eyebrow">Received</p>
        <h2>The night is noted.</h2>
        <p>
          We answer within two days. If that moon is already spoken for, we will offer the nearest dark window.
        </p>
      </div>
    );
  }

  return (
    <form className="studio-form" onSubmit={onSubmit}>
      <label className="hp">
        Company
        <input name="company" tabIndex={-1} autoComplete="off" />
      </label>
      <div className="form-row">
        <label className="field">
          <span>Name</span>
          <input name="name" autoComplete="name" required placeholder="Your name" />
        </label>
        <label className="field">
          <span>Email</span>
          <input name="email" type="email" autoComplete="email" required placeholder="you@studio.com" />
        </label>
      </div>
      <div className="form-row">
        <label className="field">
          <span>Phone</span>
          <input name="phone" type="tel" autoComplete="tel" placeholder="Optional" />
        </label>
        <label className="field">
          <span>Guests</span>
          <input name="guests" inputMode="numeric" placeholder="1–12" />
        </label>
      </div>
      <div className="form-row">
        <label className="field">
          <span>When</span>
          <input name="preferredDate" required placeholder="New moon in March" />
        </label>
        <label className="field">
          <span>Where</span>
          <input name="location" required placeholder="A place, or “help us choose”" />
        </label>
      </div>
      <label className="field">
        <span>Experience</span>
        <select name="packageName" defaultValue="Not sure yet">
          <option>Not sure yet</option>
          {services.map((service) => (
            <option key={service.slug}>{service.name}</option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>Note</span>
        <textarea name="message" placeholder="Who is coming, and what you hope the night holds." />
      </label>
      {error ? <p className="form-error">{error}</p> : null}
      <button className="btn btn--solid" type="submit" disabled={pending}>
        {pending ? "Sending…" : "Request the night"}
      </button>
    </form>
  );
}
