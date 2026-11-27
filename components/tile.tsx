import type { ReactNode } from "react";

export default function Tile({
  label,
  className = "bg-white text-ink",
  children,
}: {
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section className={`flex min-w-0 flex-col justify-between gap-4 rounded-[44px] p-8 sm:px-10 ${className}`}>
      <h2 className="font-semibold opacity-65">{label}</h2>
      {children}
    </section>
  );
}
