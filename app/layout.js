import { Montserrat, Bodoni_Moda, Newsreader } from "next/font/google";
import "./globals.css"

// Variable font with the optical-size axis, so large headings get the fine
// display hairlines (the static default is tuned for ~11pt text).
const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  weight: "variable",
  axes: ["opsz"],
  style: ["normal", "italic"],
  variable: "--font-bodoni-moda",
});

// Hairline serif for big statements (used at weight 200, like the
// references). Bodoni stays the main heading face.
const newsreader = Newsreader({
  subsets: ["latin"],
  weight: "variable",
  axes: ["opsz"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-montserrat",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${bodoniModa.variable} ${newsreader.variable} ${montserrat.variable}`}>
      <body>{children}</body>
    </html>
  );
}