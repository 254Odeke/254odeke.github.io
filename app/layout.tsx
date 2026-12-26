import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { skyGradient } from "../lib/sky.ts";
import Controls from "./controls";
import "./globals.css";

const sans = Schibsted_Grotesk({ subsets: ["latin"], variable: "--sans" });

const title = "Daniel Odeke, Solutions Architect";
const description =
  "I speak up for young people, then build the systems that serve them. Solutions architect, budget advocate, writer and physicist in Nairobi.";

export const metadata: Metadata = {
  metadataBase: new URL("https://254odeke.github.io"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", type: "profile", locale: "en_GB", images: { url: "/share.jpg", width: 1200, height: 630, alt: "Daniel Odeke and five kangas on a washing line against flowing sky blue" } },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB" className={sans.variable}>
      <body>
        <div className="sky" style={{ background: skyGradient(50) }} aria-hidden="true" />
        {children}
        <Controls />
      </body>
    </html>
  );
}
