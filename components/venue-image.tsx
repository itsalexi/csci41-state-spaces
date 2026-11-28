import Image from "next/image";

export default function VenueImage({ venueId, className = "" }: { venueId: number; className?: string }) {
  return (
    <Image
      src={`/venues/${venueId}.webp`}
      alt=""
      width={1400}
      height={1050}
      unoptimized
      loading="eager"
      className={`block h-auto ${className}`}
    />
  );
}
