import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Supreme (Fontshare). Download it and put the file in /public/fonts.
// A variable file keeps weights 400, 500 and 600 in one request.
const supreme = localFont({
  src: "../public/fonts/Supreme-Variable.woff",
  weight: "100 800",
  variable: "--font-supreme",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Roseto Cafe",
  description:
    "Coffee, plates and something sweet. Atlas Mall, floor 03. Read the menu, then choose at the counter.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={supreme.variable}>
      <body>{children}</body>
    </html>
  );
}
