import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const sans = Schibsted_Grotesk({ subsets: ["latin"], variable: "--sans" });

const title = "Daniel Odeke, Solutions Architect";
const description =
  "Solutions architect in Nairobi working with Microsoft Dynamics 365, Azure and web security. Trained in physics and computer science.";

export const metadata: Metadata = {
  metadataBase: new URL("https://254odeke.github.io"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", type: "profile", locale: "en_GB", images: "/daniel-odeke.png" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB" className={sans.variable}>
      <body>{children}</body>
    </html>
  );
}
