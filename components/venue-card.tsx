import Link from "next/link";
import VenueImage from "@/components/venue-image";
import { getLook } from "@/lib/looks";
import type { FoundVenue } from "@/lib/queries";

export default function VenueCard({
  venue,
  href,
  reason,
  large,
}: {
  venue: FoundVenue;
  href: string;
  reason?: string;
  large?: boolean;
}) {
  const { color, text } = getLook(venue.venue_id);
  const style = reason ? { backgroundColor: "#F6F6F4", color: "#4A4A52" } : { backgroundColor: color, color: text };

  return (
    <Link
      href={href}
      style={style}
      className={`group flex flex-wrap content-between items-end overflow-hidden rounded-[40px] ${large ? "min-h-[500px]" : ""}`}
    >
      <div className={large ? "grow basis-72 self-start p-10 sm:p-13" : "w-full p-8 pb-0"}>
        <h2
          className={`leading-none font-extrabold tracking-[-0.05em] ${large ? "text-[clamp(44px,5.2vw,74px)]" : reason ? "text-xl" : "text-3xl"}`}
        >
          {venue.venue_name}
        </h2>
        <p className="mt-2 text-lg font-semibold">
          {reason ?? `${venue.floor_no} ${venue.building_name}, ${venue.capacity} people`}
        </p>
      </div>
      <VenueImage
        venueId={venue.venue_id}
        className={`transition-transform duration-500 group-hover:-translate-y-2 motion-reduce:transition-none ${large ? "min-w-0 grow-[2] basis-[460px]" : "w-full"} ${reason ? "opacity-50 grayscale" : ""}`}
      />
    </Link>
  );
}
