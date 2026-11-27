import Link from "next/link";

export default function Header() {
  return (
    <header className="flex min-h-22 flex-wrap items-center justify-between gap-x-6 font-semibold">
      <Link href="/" className="py-2 text-[22px] font-extrabold tracking-tight">
        State Spaces
      </Link>
      <nav className="flex gap-7">
        <Link href="/" className="py-2">Find</Link>
        <Link href="/reservations" className="py-2">Reservations</Link>
        <Link href="/staff" className="py-2">Staff</Link>
      </nav>
    </header>
  );
}
