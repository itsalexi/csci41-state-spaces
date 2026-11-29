import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/header";
import Tile from "@/components/tile";
import VenueImage from "@/components/venue-image";
import { getLook } from "@/lib/looks";
import { agentName, customerName, formatDate, formatDateTime } from "@/lib/format";
import { findVenue, listCustomers } from "@/lib/repository";
import { readId, readSearch, toQuery, type Params } from "@/lib/search";
import BookForm from "./book-form";

const big = "text-[clamp(84px,9vw,128px)] leading-[0.86] font-extrabold tracking-[-0.075em]";
const strong = "text-2xl leading-tight font-extrabold tracking-[-0.04em]";

export default async function VenuePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Params>;
}) {
  const venueId = readId((await params).id);
  const query = await searchParams;

  const [venue, customers] = await Promise.all([findVenue(venueId), listCustomers()]);
  if (!venue) notFound();

  const search = readSearch(query);
  const { color, text } = getLook(venueId);
  const { building } = venue.agent;
  const [renovation] = venue.renovations;
  const single = venue.venue_amenities.length === 1;

  return (
    <div style={{ backgroundColor: color, color: text }} className="min-h-screen">
      <div className="mx-auto max-w-[1360px] px-4 pb-16 sm:px-10">
        <Header />
        <Link href={`/?${toQuery(search)}`} className="inline-block py-2 font-semibold underline underline-offset-4">
          Back to spaces
        </Link>

        <main className="flex flex-col items-center gap-4">
          <h1 className="text-center text-[clamp(50px,9vw,132px)] leading-[0.98] font-extrabold tracking-[-0.065em]">
            {venue.venue_name}
          </h1>
          <p className="text-xl font-semibold">
            {venue.floor_no} {building.building_name}, {venue.capacity} people
          </p>
          <VenueImage venueId={venueId} className="w-full max-w-[680px]" />
          {renovation ? (
            <p className="rounded-full bg-white px-11 py-6 text-xl font-bold text-ink">
              Under renovation since {formatDate(renovation.start_date)}
            </p>
          ) : (
            <BookForm
              venueId={venueId}
              customers={customers.map((c) => ({ value: c.customer_id, text: customerName(c) }))}
              customerId={query.customer}
              search={search}
              query={toQuery(search)}
            />
          )}
        </main>

        <div className="mt-10 grid gap-4 md:grid-cols-4">
          <Tile label="Location" className="bg-ink text-white md:col-span-2">
            <div className="flex flex-wrap items-end gap-x-7 gap-y-3">
              <span className={big}>{venue.floor_no}</span>
              <p className="text-lg">
                <span className={`block ${strong}`}>{building.building_name}</span>
                {building.street_address}
                <br />
                {building.city}
              </p>
            </div>
          </Tile>
          <Tile label="People">
            <span className={big}>{venue.capacity}</span>
          </Tile>
          <Tile label="Square meters">
            <span className={big}>{Number(venue.floor_area)}</span>
          </Tile>

          <Tile label="Amenities" className="bg-white text-ink md:col-span-3">
            <ul className="grid grow grid-cols-[repeat(auto-fit,minmax(min(180px,100%),1fr))] gap-x-6 gap-y-9 pt-3">
              {venue.venue_amenities.map(({ amenity, quantity }) => (
                <li key={amenity.amenity_id}>
                  <span
                    className={`font-extrabold tracking-[-0.07em] ${single ? "text-[clamp(110px,13vw,190px)] leading-[0.9]" : "text-[64px] leading-none"}`}
                  >
                    {quantity}
                  </span>
                  <p className={`font-extrabold tracking-[-0.035em] ${single ? "text-3xl" : "text-xl"}`}>
                    {amenity.amenity_type}
                  </p>
                  <p className="text-muted">{amenity.description}</p>
                </li>
              ))}
            </ul>
          </Tile>
          <div className="flex flex-col gap-4">
            {!renovation && (
              <Tile label="Booked">
                {venue.reservations.length === 0 && <p className={strong}>No bookings</p>}
                <ul className="flex flex-col gap-3">
                  {venue.reservations.map((r) => (
                    <li key={r.reservation_id} className="font-bold">
                      {formatDateTime(r.start_datetime)}
                      <br />
                      to {formatDateTime(r.end_datetime)}
                    </li>
                  ))}
                </ul>
              </Tile>
            )}
            <Tile label="Agent">
              <p className={strong}>{agentName(venue.agent)}</p>
            </Tile>
            <Tile label="Type">
              <p className={strong}>{venue.venue_type}</p>
            </Tile>
          </div>
        </div>
        <p className="pt-5 font-semibold">Venue ID {venue.venue_id}</p>
      </div>
    </div>
  );
}
