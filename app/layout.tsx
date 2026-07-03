import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
});

export const metadata: Metadata = {
  title: "SolarNova Energy | Premium Solar Installation",
  description:
    "Residential and commercial solar panel installation services with premium design, battery storage, and long-term savings."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} bg-navy text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
