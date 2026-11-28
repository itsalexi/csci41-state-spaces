"use client";

import { Label, NumberField } from "@heroui/react";

export default function NumberStepper({
  label,
  name,
  defaultValue,
  large,
}: {
  label: string;
  name: string;
  defaultValue: number;
  large?: boolean;
}) {
  if (large) {
    return (
      <NumberField
        aria-label={label}
        name={name}
        defaultValue={defaultValue}
        minValue={1}
        className="stepper-large"
      >
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input />
          <NumberField.IncrementButton />
        </NumberField.Group>
      </NumberField>
    );
  }

  return (
    <NumberField name={name} defaultValue={defaultValue} minValue={1} className="field-box basis-32">
      <Label className="text-sm font-semibold text-muted">{label}</Label>
      <NumberField.Group className="field-value gap-1">
        <NumberField.DecrementButton className="flex size-8 items-center justify-center rounded-full border-0 bg-soft text-ink" />
        <NumberField.Input className="w-12 grow border-0 bg-transparent p-0 text-center text-lg font-bold text-ink shadow-none" />
        <NumberField.IncrementButton className="flex size-8 items-center justify-center rounded-full border-0 bg-soft text-ink" />
      </NumberField.Group>
    </NumberField>
  );
}
