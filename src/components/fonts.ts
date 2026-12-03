import localFont from "next/font/local";

// Self-hosted (OFL licence in src/fonts/). No request to any font service.
export const geistSans = localFont({
  src: "../fonts/Geist-Variable.woff2",
  variable: "--font-geist-sans",
  display: "swap",
});
