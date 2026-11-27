import type { ComponentProps } from "react";

export default function TextField({ label, ...props }: ComponentProps<"input"> & { label: string }) {
  return (
    <label className="field-box">
      {label}
      <input {...props} className="field-value" />
    </label>
  );
}
