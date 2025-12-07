import type { Metadata } from "next";
import "./globals.css";
import { Space_Grotesk, Plus_Jakarta_Sans } from "next/font/google";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "GlassForge",
  description:
    "Black-and-gold glassmorphism UI card generator. AI-inspired, cost-free frontend demo built with Next.js, Tailwind, and Framer Motion.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${display.variable}`}
    >
      <body className="h-full bg-[#020308] text-zinc-100 antialiased">
        {children}
      </body>
    </html>
  );
}
