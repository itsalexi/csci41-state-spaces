export type Params = { [key: string]: string | undefined };

export type Search = { type: string; people: number; start: string; end: string };

const HOUR = 60 * 60 * 1000;
const MANILA_OFFSET = 8 * HOUR;

function isDateTime(value?: string): value is string {
  const date = new Date(`${value}Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 16) === value;
}

export function readId(value?: string) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 && id <= 2147483647 ? id : 0;
}

export function readSearch(params: Params): Search {
  const tomorrow = new Date(Date.now() + MANILA_OFFSET + 24 * HOUR).toISOString().slice(0, 10);
  return {
    type: params.type || "any",
    people: Math.max(1, Math.floor(Number(params.people)) || 10),
    start: isDateTime(params.start) ? params.start : `${tomorrow}T09:00`,
    end: isDateTime(params.end) ? params.end : `${tomorrow}T12:00`,
  };
}

export function toQuery({ type, people, start, end }: Search) {
  return new URLSearchParams({ type, people: String(people), start, end }).toString();
}
