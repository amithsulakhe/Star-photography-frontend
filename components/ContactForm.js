"use client";

import { useState } from "react";
import { API_URL } from "../lib/api";

export default function ContactForm() {
  const [done, setDone] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(event) {
    event.preventDefault();
    setError("");
    setPending(true);
    const payload = Object.fromEntries(new FormData(event.currentTarget).entries());

    try {
      const response = await fetch(`${API_URL}/api/inquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.message || "The note did not go through.");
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
        <h2>We have the note.</h2>
        <p>It is on the studio desk. We write back by hand, usually within two days.</p>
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
      <label className="field">
        <span>Subject</span>
        <input name="subject" placeholder="A print, a date, a question" />
      </label>
      <label className="field">
        <span>Message</span>
        <textarea name="message" required placeholder="Write as if you were leaving a note on the studio table." />
      </label>
      {error ? <p className="form-error">{error}</p> : null}
      <button className="btn btn--solid" type="submit" disabled={pending}>
        {pending ? "Sending…" : "Send the note"}
      </button>
    </form>
  );
}
