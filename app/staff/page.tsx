import Link from "next/link";
import Button from "@/components/button";
import FormBar from "@/components/form-bar";
import Page from "@/components/page";
import Row from "@/components/row";
import StaffHeader from "@/components/staff-header";
import SelectField from "@/components/select-field";
import Title from "@/components/title";
import { listBookings } from "@/lib/queries";
import { listVenues, listVenueTypes } from "@/lib/repository";
import { readId, type Params } from "@/lib/search";

const times = [
  { value: "upcoming", text: "Upcoming" },
  { value: "past", text: "Past" },
  { value: "all", text: "All" },
];

export default async function BookingsPage({ searchParams }: { searchParams: Promise<Params> }) {
  const params = await searchParams;
  const when = params.when ?? "upcoming";
  const type = params.type || "any";
  const venueId = readId(params.venue);
  const [bookings, types, venues] = await Promise.all([
    listBookings(when, type, venueId),
    listVenueTypes(),
    listVenues(),
  ]);

  return (
    <Page staff>
      <StaffHeader current="Bookings" />
      <Title>Bookings</Title>
      <FormBar key={`${when}-${type}-${venueId}`} className="max-w-[900px] bg-white">
        <SelectField label="When" name="when" defaultValue={when} options={times} />
        <SelectField
          label="Type"
          name="type"
          defaultValue={type}
          options={[{ value: "any", text: "Any" }, ...types.map((t) => ({ value: t.venue_type, text: t.venue_type }))]}
        />
        <SelectField
          label="Venue"
          name="venue"
          defaultValue={String(venueId)}
          options={[{ value: 0, text: "Any" }, ...venues.map((v) => ({ value: v.venue_id, text: v.venue_name }))]}
        />
        <Button>Show</Button>
      </FormBar>
      <main className="flex flex-col gap-3.5 pt-8">
        {bookings.length === 0 && <p className="text-2xl font-bold">No bookings.</p>}
        {bookings.map((b) => (
          <Link key={b.reservation_id} href={`/reservations?customer=${b.customer_id}`}>
            <Row
              venueId={b.venue_id}
              title={b.customer_name}
              lines={[b.venue_name, `${b.number_of_participants} people`]}
              side={[b.start_text, `to ${b.end_text}`]}
              month={b.month}
              day={b.day}
              active={b.upcoming}
            />
          </Link>
        ))}
      </main>
    </Page>
  );
}
