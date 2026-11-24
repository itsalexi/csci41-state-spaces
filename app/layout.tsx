import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "State Spaces",
  description: "Cloud 9 prototype for the State Spaces case",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900">
        <nav className="flex gap-6 border-b bg-white px-6 py-3">
          <span className="font-semibold">State Spaces</span>
          <Link href="/">Venues</Link>
          <Link href="/reserve">Reserve</Link>
          <Link href="/summary">Reservation summary</Link>
          <Link href="/renovations">Renovations</Link>
        </nav>
        <main className="mx-auto max-w-5xl p-6">{children}</main>
      </body>
    </html>
  );
}
