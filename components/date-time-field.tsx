"use client";

import { Calendar, ListBox, Popover } from "@heroui/react";
import { getLocalTimeZone, parseDate, parseDateTime, today } from "@internationalized/date";
import { useState } from "react";

const times = Array.from({ length: 48 }, (_, i) => {
  const hour = Math.floor(i / 2);
  const minute = i % 2 ? "30" : "00";
  return {
    id: `${String(hour).padStart(2, "0")}:${minute}`,
    text: `${hour % 12 || 12}:${minute} ${hour < 12 ? "AM" : "PM"}`,
  };
});

function format(value: string) {
  return new Date(`${value}Z`).toLocaleString("en-US", {
    timeZone: "UTC",
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function scrollToSelected(list: HTMLElement | null) {
  requestAnimationFrame(() => {
    const item = list?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (list && item) list.scrollTop += item.getBoundingClientRect().top - list.getBoundingClientRect().top - 100;
  });
}

export default function DateTimeField({
  label,
  name,
  value,
  after,
  onChange,
}: {
  label: string;
  name: string;
  value: string;
  after?: string;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [date, time] = value.split("T");

  function change(next: string) {
    if (after && next <= after) next = parseDateTime(after).add({ hours: 1 }).toString().slice(0, 16);
    onChange(next);
  }

  return (
    <>
      <input type="hidden" name={name} value={value} />
      <Popover isOpen={open} onOpenChange={setOpen}>
        <Popover.Trigger className="field-box basis-56 cursor-pointer">
          {label}
          <span className="field-value whitespace-nowrap">{format(value)}</span>
        </Popover.Trigger>
        <Popover.Content placement="bottom start" className="popover-panel max-w-none">
          <Popover.Dialog aria-label={label} className="flex gap-2 p-0 sm:gap-5">
            <Calendar
              aria-label={`${label} date`}
              value={parseDate(date)}
              minValue={after ? parseDate(after.slice(0, 10)) : today(getLocalTimeZone())}
              onChange={(next) => change(`${next}T${time}`)}
            >
              <Calendar.Header>
                <Calendar.Heading />
                <Calendar.NavButton slot="previous" />
                <Calendar.NavButton slot="next" />
              </Calendar.Header>
              <Calendar.Grid>
                <Calendar.GridHeader>
                  {(day) => <Calendar.HeaderCell>{day}</Calendar.HeaderCell>}
                </Calendar.GridHeader>
                <Calendar.GridBody>{(day) => <Calendar.Cell date={day} />}</Calendar.GridBody>
              </Calendar.Grid>
            </Calendar>
            <div ref={scrollToSelected} className="max-h-64 w-22 overflow-y-auto sm:max-h-80 sm:w-36">
              <ListBox
                aria-label={`${label} time`}
                selectionMode="single"
                disallowEmptySelection
                selectedKeys={[time]}
                disabledKeys={times.filter((t) => after && `${date}T${t.id}` <= after).map((t) => t.id)}
                onSelectionChange={(keys) => {
                  change(`${date}T${[...keys][0]}`);
                  setOpen(false);
                }}
              >
                {times.map((t) => (
                  <ListBox.Item
                    key={t.id}
                    id={t.id}
                    textValue={t.text}
                    className="justify-center rounded-full px-0 py-2.5 text-sm font-semibold sm:text-base data-[selected]:bg-accent data-[selected]:text-white"
                  >
                    {t.text}
                  </ListBox.Item>
                ))}
              </ListBox>
            </div>
          </Popover.Dialog>
        </Popover.Content>
      </Popover>
    </>
  );
}
