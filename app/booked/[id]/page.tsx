import Link from "next/link";
import { notFound } from "next/navigation";
import ButtonLink from "@/components/button-link";
import CustomerFacts from "@/components/customer-facts";
import Header from "@/components/header";
import Page from "@/components/page";
import ReservationRow from "@/components/reservation-row";
import Title from "@/components/title";
import { getCustomerReservations } from "@/lib/queries";
import { findCustomer, findReservation } from "@/lib/repository";
import { readId, readSearch, toQuery, type Params } from "@/lib/search";

export default async function BookedPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Params>;
}) {
  const booked = await findReservation(readId((await params).id));
  if (!booked) notFound();

  const [customer, reservations] = await Promise.all([
    findCustomer(booked.customer_id),
    getCustomerReservations(booked.customer_id),
  ]);
  const reservation = reservations.find((r) => r.reservation_id === booked.reservation_id);
  if (!customer || !reservation) notFound();

  return (
    <Page>
      <Header />
      <Title>Booked.</Title>
      <CustomerFacts customer={customer} />
      <ReservationRow reservation={reservation} />
      <div className="flex flex-wrap items-center gap-6 pt-8">
        <ButtonLink href={`/?${toQuery(readSearch(await searchParams))}`}>Book another space</ButtonLink>
        <Link href={`/reservations?customer=${customer.customer_id}`} className="py-2 font-semibold underline underline-offset-4">
          All reservations
        </Link>
      </div>
    </Page>
  );
}
