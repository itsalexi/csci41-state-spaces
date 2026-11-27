import Link from "next/link";
import type { ReactNode } from "react";

export default function ButtonLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-14 items-center justify-center rounded-full bg-ink px-7 font-bold text-white"
    >
      {children}
    </Link>
  );
}
