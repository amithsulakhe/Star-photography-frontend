import { usePageTitle } from "../lib/useApi";

const PRINCIPLES = [
  ["Dark, or not at all", "We work where the sky is actually dark. A scenic overlook under a town glow is a different photograph, and we will say so."],
  ["Small on purpose", "Four people is a crowd after midnight. Direction stays quiet. Phones stay down while eyes adjust."],
  ["No invented skies", "If the core never clears, or the aurora stays north of us, we reschedule. The edit does not borrow a galaxy from another night."],
];

const NOTES = [
  ["What to wear", "Layers you can stand in. A hat. Shoes you trust on rock. We bring the low light; you bring patience and warmth."],
  ["What to expect", "A lot of waiting that does not feel like waiting once the sky starts. We will tell you where to stand, and when to be still."],
  ["What you receive", "A private gallery, edited down. Files you can print. Advice on size and paper if a frame deserves a wall."],
];

export default function Studio() {
  usePageTitle("Studio");

  return (
    <div className="page">
      <div className="wrap">
        <header className="page-head">
          <p className="eyebrow">The studio</p>
          <h1>A practice that works after dark.</h1>
          <p className="lede">
            Star Photography is a commissioned night studio. We photograph the Milky Way, the aurora, and the deep sky for people who would rather have twelve true frames than a hundred almosts.
          </p>
        </header>

        <section className="section">
          <div className="principles">
            {PRINCIPLES.map(([title, copy]) => (
              <article className="principle" key={title}>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" style={{ paddingTop: 0 }}>
          <div className="section-head">
            <p className="eyebrow">In the field</p>
            <h2>Before you say yes.</h2>
          </div>
          <div className="notes-grid">
            {NOTES.map(([title, copy]) => (
              <article className="note-card" key={title}>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" style={{ paddingTop: 10 }}>
          <p className="eyebrow">Where</p>
          <h2>Based wherever the sky is dark.</h2>
          <p className="lede">
            Commissions travel. A local night can be a ridge an hour from town. An expedition is a reserve worth the flight. Tell us the season you can keep, and we will tell you if the sky is worth it.
          </p>
        </section>
      </div>
    </div>
  );
}
