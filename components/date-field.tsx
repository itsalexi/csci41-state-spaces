"use client";

import { DateField as Field, Label } from "@heroui/react";
import { parseDate } from "@internationalized/date";

export default function DateField({
  label,
  name,
  defaultValue,
}: {
  label: string;
  name: string;
  defaultValue?: string;
}) {
  return (
    <Field name={name} defaultValue={defaultValue ? parseDate(defaultValue) : undefined} className="field-box">
      <Label className="text-sm font-semibold text-muted">{label}</Label>
      <Field.Group className="field-value">
        <Field.Input className="p-0">{(segment) => <Field.Segment segment={segment} />}</Field.Input>
      </Field.Group>
    </Field>
  );
}
