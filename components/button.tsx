import type { ComponentProps } from "react";

export default function Button(props: ComponentProps<"button">) {
  return (
    <button
      {...props}
      className="min-h-15 grow cursor-pointer sm:grow-0 rounded-full bg-ink px-9 text-lg font-bold text-white disabled:opacity-60"
    />
  );
}
