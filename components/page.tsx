import type { ReactNode } from "react";

export default function Page({ staff, children }: { staff?: boolean; children: ReactNode }) {
  return (
    <div className={`min-h-screen ${staff ? "bg-soft" : "bg-white"}`}>
      <div className="mx-auto max-w-[1280px] px-4 pb-20 sm:px-10">{children}</div>
    </div>
  );
}
