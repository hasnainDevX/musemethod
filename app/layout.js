import { Montserrat, Bodoni_Moda } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css"
import SmoothScroll from "./components/SmoothScroll";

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
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}