import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const LINKS = [
  ["/work", "Work"],
  ["/experiences", "Experiences"],
  ["/studio", "Studio"],
  ["/contact", "Contact"],
];

function Mark() {
  return (
    <svg className="mark" viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 1.5 18.4 13.6 30.5 16 18.4 18.4 16 30.5 13.6 18.4 1.5 16 13.6 13.6Z" />
    </svg>
  );
}

export default function Header() {
  const { pathname } = useLocation();
  const home = pathname === "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = !home || scrolled || open;

  return (
    <header className={`site-header ${solid ? "is-solid" : ""}`}>
      <Link to="/" className="brand" aria-label="Star Photography, home">
        <Mark />
        <span>
          Star
          <small>Photography</small>
        </span>
      </Link>
      <button
        className="nav-toggle"
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Close" : "Menu"}
      </button>
      <nav className={open ? "nav-links is-open" : "nav-links"}>
        {LINKS.map(([href, label]) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link key={href} to={href} className={active ? "is-active" : undefined}>
              {label}
            </Link>
          );
        })}
        <Link className="btn btn--solid" to="/book">
          Book a night
        </Link>
      </nav>
    </header>
  );
}
