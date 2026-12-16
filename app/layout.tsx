import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cephas Litunga Simbaya — Portfolio",
  description:
    "3rd-year Computer Science student — backend & systems. Open to internships.",
  openGraph: {
    title: "Cephas Litunga Simbaya — Portfolio",
    description:
      "3rd-year Computer Science student — backend & systems. Open to internships.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">{children}</body>
    </html>
  );
}