import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "State Spaces",
  description: "Book a space in Metro City",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={figtree.variable}>
      <body className="font-sans text-[17px] leading-snug text-ink antialiased">{children}</body>
    </html>
  );
}
