import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Perfect Swing Path Board | See the Path. Shape the Shot.",
  description:
    "Master draw, fade, and straight shots with the only training board built on Trackman's nine ball flight laws — designed by PGA Teaching Professional Ned Martin.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth bg-sp-navy">
      <body
        className={`${cormorant.variable} ${dmSans.variable} bg-sp-navy font-body text-sp-white antialiased overflow-x-hidden min-h-screen bg-noise relative`}
      >
        {/* Gradient orbs — painterly atmospheric background */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
          <div className="gradient-orb orb-1 absolute rounded-full blur-[140px] opacity-15" />
          <div className="gradient-orb orb-2 absolute rounded-full blur-[140px]" />
          <div className="gradient-orb orb-3 absolute rounded-full blur-[140px]" />
        </div>
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
