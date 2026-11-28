import VenueImage from "@/components/venue-image";
import { getLook } from "@/lib/looks";

export default function Row({
  venueId,
  title,
  lines,
  side,
  month,
  day,
  active,
  background = "#FFFFFF",
}: {
  venueId: number;
  title: string;
  lines: string[];
  side: string[];
  month?: string;
  day?: string;
  active?: boolean;
  background?: string;
}) {
  const { color, text } = getLook(venueId);

  return (
    <div
      style={active ? { backgroundColor: color, color: text } : { backgroundColor: background }}
      className="flex min-h-42 flex-wrap items-center gap-x-8 gap-y-2 rounded-[40px] px-6 py-5 sm:pl-10"
    >
      {day && (
        <div className="w-28 font-semibold">
          {month}
          <div className="text-[68px] leading-none font-extrabold tracking-[-0.06em]">{day}</div>
        </div>
      )}
      <div className="min-w-0 grow basis-72 font-medium">
        <h2 className="mb-1.5 text-[32px] leading-tight font-extrabold tracking-[-0.045em]">{title}</h2>
        {lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
      <div className="basis-56 font-bold">
        {side.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
      <VenueImage venueId={venueId} className="w-46" />
    </div>
  );
}
