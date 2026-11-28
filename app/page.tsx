import Button from "@/components/button";
import ButtonLink from "@/components/button-link";
import Header from "@/components/header";
import NumberStepper from "@/components/number-stepper";
import Page from "@/components/page";
import SelectField from "@/components/select-field";
import TimeRange from "@/components/time-range";
import VenueCard from "@/components/venue-card";
import { findVenues, type FoundVenue } from "@/lib/queries";
import { listVenueTypes } from "@/lib/repository";
import { readSearch, toQuery, type Params } from "@/lib/search";

function getReason(venue: FoundVenue, people: number) {
  if (venue.under_renovation) return "Under renovation";
  if (venue.capacity < people) return `Fits ${venue.capacity}`;
  if (venue.booked) return "Booked";
}

export default async function FindPage({ searchParams }: { searchParams: Promise<Params> }) {
  const search = readSearch(await searchParams);
  const badTimes = search.end <= search.start;
  const [venues, types] = await Promise.all([
    badTimes ? [] : findVenues(search.type, search.start, search.end),
    listVenueTypes(),
  ]);

  const query = toQuery(search);
  const results = venues.map((venue) => ({
    venue,
    reason: getReason(venue, search.people),
    href: `/venues/${venue.venue_id}?${query}`,
  }));
  const [best, ...others] = results.filter((result) => !result.reason);
  const unavailable = results.filter((result) => result.reason);
  const largest = Math.max(0, ...venues.map((venue) => venue.capacity));
  const tooMany = largest > 0 && largest < search.people;

  let message;
  if (badTimes) message = "End must be after start.";
  else if (tooMany) message = `No space fits ${search.people} people. The largest fits ${largest}.`;
  else if (!best) message = "Nothing is free at that time.";

  return (
    <Page>
      <Header />
      <form key={query}>
        <div className="flex flex-wrap items-center gap-x-[0.22em] gap-y-3 pt-10 pb-8 text-[clamp(52px,9.4vw,136px)] leading-[1.1] font-extrabold tracking-[-0.06em]">
          <h1>A space for</h1>
          <NumberStepper large label="People" name="people" defaultValue={search.people} />
        </div>
        <div className="flex max-w-[1120px] flex-wrap items-center gap-1 rounded-[40px] bg-soft p-2.5">
          <SelectField
            label="Type"
            name="type"
            defaultValue={search.type}
            options={[{ value: "any", text: "Any" }, ...types.map((t) => ({ value: t.venue_type, text: t.venue_type }))]}
          />
          <TimeRange start={search.start} end={search.end} />
          <Button>Find</Button>
        </div>
      </form>

      <main className="mt-11 flex flex-col gap-4.5">
        {message && (
          <p className="text-[clamp(30px,4vw,52px)] leading-tight font-extrabold tracking-[-0.05em]">{message}</p>
        )}
        {tooMany && (
          <div>
            <ButtonLink href={`/?${toQuery({ ...search, people: largest })}`}>Show spaces for {largest}</ButtonLink>
          </div>
        )}
        {!message && <VenueCard {...best} large />}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-4.5 empty:hidden">
          {others.map((result) => (
            <VenueCard key={result.venue.venue_id} {...result} />
          ))}
        </div>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(min(240px,100%),1fr))] gap-4.5 empty:hidden">
          {unavailable.map((result) => (
            <VenueCard key={result.venue.venue_id} {...result} />
          ))}
        </div>
      </main>
    </Page>
  );
}
