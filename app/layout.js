import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-fraunces",
});

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-manrope",
});

export const metadata = {
  title: "BS Furniture — Mobilje sipas masës suaj | Prishtinë",
  description:
    "BS Furniture — punishte karpenterie në Prishtinë me 15 vjet përvojë. Mobilje sipas masës, ndërtim dhe montim garderobash. Na kontaktoni: +383 45 321 061.",
  openGraph: {
    title: "BS Furniture — Mobilje sipas masës suaj",
    description:
      "Punishte karpenterie në Prishtinë me 15 vjet përvojë: mobilje sipas masës, ndërtim dhe montim garderobash.",
    locale: "sq_AL",
    type: "website",
    siteName: "BS Furniture",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#14100b",
};

export default function RootLayout({ children }) {
  return (
    <html lang="sq" className={`${fraunces.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
