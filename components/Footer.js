import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="brand-lockup">Star Photography</p>
          <p className="footer-note">
            Commissioned nights under the Milky Way, the aurora, and the deep sky.
            We stay until the photograph is honest, then we stop.
          </p>
        </div>
        <div>
          <p className="eyebrow">Visit</p>
          <Link href="/work">The archive</Link>
          <Link href="/experiences">Experiences</Link>
          <Link href="/studio">The studio</Link>
          <Link href="/book">Reserve a night</Link>
        </div>
        <div>
          <p className="eyebrow">Desk</p>
          <Link href="/contact">Write to us</Link>
          <Link href="/desk">Studio desk</Link>
          <p className="footer-note">Messages and reservations are kept in the desk, not lost in an inbox.</p>
        </div>
      </div>
      <div className="wrap footer-base">
        <span>© {new Date().getFullYear()} Star Photography</span>
        <span>Sample skies courtesy of photographers on Unsplash.</span>
      </div>
    </footer>
  );
}
