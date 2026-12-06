import ContactForm from "../components/ContactForm";
import { usePageTitle } from "../lib/useApi";

export default function Contact() {
  usePageTitle("Contact");

  return (
    <div className="page">
      <div className="wrap split">
        <div>
          <p className="eyebrow">Correspondence</p>
          <h1>Write to the studio.</h1>
          <p className="lede">
            Prints, dates, a question about a sky. Notes land on the studio desk and are answered by hand, usually within two days — later if we were out all night.
          </p>
          <p className="fine">For a commission, the reservation form is the clearer door. This one is for everything else.</p>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}
