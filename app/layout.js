import { Montserrat, Bodoni_Moda } from "next/font/google";
import "./globals.css"
import AuditPopup from "./components/AuditPopup";
import { SITE_URL } from "./lib/site";

// Shared by every page. Each page sets its own title and description; the
// link preview (opengraph-image.jpg, next to this file) and the icons
// (favicon.ico, icon.png, apple-icon.png) come from files in app/, and the
// preview's title and text follow each page's own.
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Muse Method",
  description:
    "Social media management, content and strategy for beauty, fashion and lifestyle brands, by Amija Wento.",
  applicationName: "Muse Method",
  openGraph: {
    siteName: "Muse Method",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
  },
};

// Variable font with the optical-size axis, so large headings get the fine
// display hairlines (the static default is tuned for ~11pt text).
const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  weight: "variable",
  axes: ["opsz"],
  style: ["normal", "italic"],
  variable: "--font-bodoni-moda",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-montserrat",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${bodoniModa.variable} ${montserrat.variable}`}>
      <body>
        {children}
        <AuditPopup />
      </body>
    </html>
  );
}