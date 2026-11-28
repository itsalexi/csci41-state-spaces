"use client";

import { Label, ListBox, Select } from "@heroui/react";

export type Option = { value: string | number; text: string };

export default function SelectField({
  label,
  name,
  options,
  defaultValue,
  placeholder,
}: {
  label: string;
  name: string;
  options: Option[];
  defaultValue?: string | number;
  placeholder?: string;
}) {
  return (
    <Select
      name={name}
      defaultValue={defaultValue && String(defaultValue)}
      placeholder={placeholder}
      className="field-box basis-44"
    >
      <Label className="text-sm font-semibold text-muted">{label}</Label>
      <Select.Trigger className="field-value">
        <Select.Value className="truncate text-lg font-bold text-ink" />
        <Select.Indicator />
      </Select.Trigger>
      <Select.Popover className="popover-panel min-w-64 p-2">
        <ListBox>
          {options.map((option) => (
            <ListBox.Item
              key={option.value}
              id={String(option.value)}
              textValue={option.text}
              className="rounded-2xl px-4 py-3 text-base font-semibold"
            >
              {option.text}
              <ListBox.ItemIndicator />
            </ListBox.Item>
          ))}
        </ListBox>
      </Select.Popover>
    </Select>
  );
}
