import "./globals.css";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import Header from "../components/Header";
import Footer from "../components/Footer";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const sans = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
});

export const metadata = {
  title: {
    default: "Star Photography",
    template: "%s — Star Photography",
  },
  description:
    "Private star photography. Milky Way nights, aurora watches, and dark-sky expeditions, finished by hand.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <Header />
        <main id="content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
