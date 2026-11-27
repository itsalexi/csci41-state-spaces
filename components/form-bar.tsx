import type { ComponentProps } from "react";

export default function FormBar({ className = "bg-soft", ...props }: ComponentProps<"form">) {
  return (
    <form
      {...props}
      className={`flex flex-wrap items-center gap-1 rounded-[40px] p-2.5 text-ink ${className}`}
    />
  );
}
