import type { ReactNode } from "react";

export default function Title({ children }: { children: ReactNode }) {
  return (
    <h1 className="pt-10 pb-8 text-[clamp(52px,8vw,112px)] leading-none font-extrabold tracking-[-0.06em]">
      {children}
    </h1>
  );
}
