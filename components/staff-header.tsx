import Link from "next/link";
import ButtonLink from "@/components/button-link";

const tabs = [
  { name: "Bookings", href: "/staff" },
  { name: "Renovations", href: "/staff/renovations" },
  { name: "Agents", href: "/staff/agents" },
];

export default function StaffHeader({ current }: { current: string }) {
  return (
    <header className="flex min-h-22 flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3">
      <Link href="/staff" className="text-[22px] font-extrabold tracking-tight">
        State Spaces
      </Link>
      <div className="flex flex-wrap items-center gap-3">
        <nav className="flex rounded-full bg-[#E9E9E5] p-1">
          {tabs.map((tab) => (
            <Link
              key={tab.name}
              href={tab.href}
              className={`rounded-full px-5 py-2.5 font-semibold ${tab.name === current ? "bg-white" : ""}`}
            >
              {tab.name}
            </Link>
          ))}
        </nav>
        <ButtonLink href="/">New booking</ButtonLink>
      </div>
    </header>
  );
}
