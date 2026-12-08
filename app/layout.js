import { Syne, DM_Sans, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const ibmPlex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-admin",
  display: "swap",
});

export const metadata = {
  title: {
    default: "Minerva Acme",
    template: "%s · Minerva Acme",
  },
  description: "Minerva Acme — products and people",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable} ${ibmPlex.variable}`}>
      <body>{children}</body>
    </html>
  );
}
