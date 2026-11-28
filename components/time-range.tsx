"use client";

import { parseDateTime } from "@internationalized/date";
import { useState } from "react";
import DateTimeField from "@/components/date-time-field";

export default function TimeRange({ start, end }: { start: string; end: string }) {
  const [range, setRange] = useState({ start, end });

  function changeStart(next: string) {
    const length = parseDateTime(range.end).compare(parseDateTime(range.start));
    const moved = parseDateTime(next).add({ milliseconds: length });
    setRange({ start: next, end: moved.toString().slice(0, 16) });
  }

  return (
    <>
      <DateTimeField label="Start" name="start" value={range.start} onChange={changeStart} />
      <DateTimeField
        label="End"
        name="end"
        value={range.end}
        after={range.start}
        onChange={(next) => setRange({ ...range, end: next })}
      />
    </>
  );
}
