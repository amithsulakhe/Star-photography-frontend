"use client";

import { useEffect, useMemo, useState } from "react";
import { API_URL } from "../lib/api";

const STORAGE = "star-desk-key";
const STATUSES = ["new", "confirmed", "completed", "declined"];

export default function DeskPanel() {
  const [key, setKey] = useState("");
  const [draft, setDraft] = useState("");
  const [authed, setAuthed] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [filter, setFilter] = useState("all");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const saved = sessionStorage.getItem(STORAGE) || "";
    if (saved) {
      setKey(saved);
      setDraft(saved);
      load(saved);
    }
  }, []);

  const visible = useMemo(
    () => (filter === "all" ? bookings : bookings.filter((item) => item.status === filter)),
    [bookings, filter]
  );

  async function load(adminKey) {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`${API_URL}/api/admin/overview`, {
        headers: { "x-admin-key": adminKey },
      });
      if (response.status === 401) {
        sessionStorage.removeItem(STORAGE);
        setAuthed(false);
        setError("That key does not open the desk.");
        return;
      }
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "The desk did not open.");
      setBookings(data.bookings || []);
      setInquiries(data.inquiries || []);
      setAuthed(true);
      setKey(adminKey);
      sessionStorage.setItem(STORAGE, adminKey);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function updateStatus(id, status) {
    const previous = bookings;
    setBookings((current) => current.map((item) => (item._id === id ? { ...item, status } : item)));
    const response = await fetch(`${API_URL}/api/admin/bookings/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", "x-admin-key": key },
      body: JSON.stringify({ status }),
    });
    if (!response.ok) {
      setBookings(previous);
      setError("Could not update that reservation.");
    }
  }

  async function dismiss(kind, id) {
    const response = await fetch(`${API_URL}/api/admin/${kind}/${id}`, {
      method: "DELETE",
      headers: { "x-admin-key": key },
    });
    if (!response.ok) {
      setError("Could not dismiss that.");
      return;
    }
    if (kind === "bookings") setBookings((current) => current.filter((item) => item._id !== id));
    else setInquiries((current) => current.filter((item) => item._id !== id));
  }

  if (!authed) {
    return (
      <form
        className="desk-gate"
        onSubmit={(event) => {
          event.preventDefault();
          load(draft.trim());
        }}
      >
        <p className="eyebrow">Private</p>
        <h1>Studio desk</h1>
        <p className="lede">Reservations and notes live here. The key is the admin key in the API env file.</p>
        <label className="field">
          <span>Desk key</span>
          <input
            type="password"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            autoComplete="current-password"
          />
        </label>
        {error ? <p className="form-error">{error}</p> : null}
        <button className="btn btn--solid" type="submit" disabled={loading || !draft.trim()}>
          {loading ? "Opening…" : "Open the desk"}
        </button>
      </form>
    );
  }

  return (
    <div className="desk-board">
      <div className="section-head">
        <p className="eyebrow">Private</p>
        <h1>Studio desk</h1>
        <button
          className="text-button"
          type="button"
          onClick={() => {
            sessionStorage.removeItem(STORAGE);
            setAuthed(false);
            setKey("");
            setDraft("");
          }}
        >
          Lock
        </button>
      </div>
      {error ? <p className="form-error">{error}</p> : null}

      <section className="desk-section">
        <div className="desk-toolbar">
          <h2>Reservations</h2>
          <div className="filters">
            <button type="button" className={filter === "all" ? "filter is-on" : "filter"} onClick={() => setFilter("all")}>
              All {bookings.length}
            </button>
            {STATUSES.map((status) => (
              <button
                key={status}
                type="button"
                className={filter === status ? "filter is-on" : "filter"}
                onClick={() => setFilter(status)}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
        {visible.length === 0 ? <p className="quiet">No reservations in this view.</p> : null}
        {visible.map((booking) => (
          <article className="desk-card" key={booking._id}>
            <div>
              <strong>{booking.name}</strong>
              <p>
                {booking.packageName} · {booking.preferredDate}
              </p>
              <p>{booking.location}{booking.guests ? ` · ${booking.guests} guests` : ""}</p>
              <p>
                <a href={`mailto:${booking.email}`}>{booking.email}</a>
                {booking.phone ? ` · ${booking.phone}` : ""}
              </p>
              {booking.message ? <p className="desk-note">{booking.message}</p> : null}
              <p className="desk-time">{new Date(booking.createdAt).toLocaleString()}</p>
            </div>
            <div className="desk-actions">
              <select value={booking.status} onChange={(event) => updateStatus(booking._id, event.target.value)}>
                {STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
              <button type="button" className="text-button" onClick={() => dismiss("bookings", booking._id)}>
                Dismiss
              </button>
            </div>
          </article>
        ))}
      </section>

      <section className="desk-section">
        <h2>Notes</h2>
        {inquiries.length === 0 ? <p className="quiet">No notes yet.</p> : null}
        {inquiries.map((note) => (
          <article className="desk-card" key={note._id}>
            <div>
              <strong>{note.name}</strong>
              <p>{note.subject || "No subject"}</p>
              <p>
                <a href={`mailto:${note.email}`}>{note.email}</a>
              </p>
              <p className="desk-note">{note.message}</p>
              <p className="desk-time">{new Date(note.createdAt).toLocaleString()}</p>
            </div>
            <div className="desk-actions">
              <button type="button" className="text-button" onClick={() => dismiss("inquiries", note._id)}>
                Dismiss
              </button>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
