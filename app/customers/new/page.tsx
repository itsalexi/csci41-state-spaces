import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/header";
import Page from "@/components/page";
import Title from "@/components/title";
import { findVenue } from "@/lib/repository";
import { readId, readSearch, toQuery, type Params } from "@/lib/search";
import CustomerForm from "./customer-form";

export default async function NewCustomerPage({ searchParams }: { searchParams: Promise<Params> }) {
  const params = await searchParams;
  const venue = await findVenue(readId(params.venue));
  if (!venue) notFound();

  const query = toQuery(readSearch(params));

  return (
    <Page>
      <Header />
      <Link href={`/venues/${venue.venue_id}?${query}`} className="inline-block py-2 font-semibold underline underline-offset-4">
        Back to {venue.venue_name}
      </Link>
      <Title>New customer</Title>
      <CustomerForm venueId={String(venue.venue_id)} query={query} />
    </Page>
  );
}
