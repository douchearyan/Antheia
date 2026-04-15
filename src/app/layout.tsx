import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Antheia Aesthetics | Skin & Hair Clinic",
  description: "Dermatologist & Hair & Skin Clinic in Dehradun. Discover advanced medifacials, laser hair removal, and anti-aging treatments.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground scroll-smooth">
        {children}
      </body>
    </html>
  );
}
