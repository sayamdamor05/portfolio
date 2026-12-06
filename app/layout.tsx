import type { Metadata, Viewport } from "next";
import {
  Abril_Fatface,
  IM_Fell_English,
  IM_Fell_English_SC,
  League_Gothic,
  Rye,
  Special_Elite,
  Ultra,
} from "next/font/google";
import "./globals.css";

const ultra = Ultra({ weight: "400", subsets: ["latin"], variable: "--f-ultra", display: "swap" });
const rye = Rye({ weight: "400", subsets: ["latin"], variable: "--f-rye", display: "swap" });
const abril = Abril_Fatface({ weight: "400", subsets: ["latin"], variable: "--f-abril", display: "swap" });
const gothic = League_Gothic({ subsets: ["latin"], variable: "--f-gothic", display: "swap" });
const fell = IM_Fell_English({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--f-fell",
  display: "swap",
});
const fellSC = IM_Fell_English_SC({ weight: "400", subsets: ["latin"], variable: "--f-fellsc", display: "swap" });
const elite = Special_Elite({ weight: "400", subsets: ["latin"], variable: "--f-elite", display: "swap" });

export const metadata: Metadata = {
  title: "Sayam Damor — A Playbill",
  description:
    "Sayam Damor — Full-Stack Engineer, AI Builder and CTO at Jolt Studios. Projects, skills and contact.",
  openGraph: {
    title: "Sayam Damor — A Playbill",
    description: "Full-Stack Engineer · AI Builder · Hackathon Finalist",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f1e6cf",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const fonts = [ultra, rye, abril, gothic, fell, fellSC, elite].map((f) => f.variable).join(" ");
  return (
    <html lang="en" className={fonts}>
      <body>{children}</body>
    </html>
  );
}
