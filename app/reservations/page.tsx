import Button from "@/components/button";
import CustomerFacts from "@/components/customer-facts";
import FormBar from "@/components/form-bar";
import Header from "@/components/header";
import Page from "@/components/page";
import ReservationRow from "@/components/reservation-row";
import SelectField from "@/components/select-field";
import Title from "@/components/title";
import { customerName } from "@/lib/format";
import { getCustomerReservations, type Reservation } from "@/lib/queries";
import { findCustomer, listCustomers } from "@/lib/repository";
import { readId, type Params } from "@/lib/search";

function Section({ title, reservations }: { title: string; reservations: Reservation[] }) {
  if (reservations.length === 0) return null;
  return (
    <section className="flex flex-col gap-3.5 pt-8">
      <h2 className="text-[34px] font-extrabold tracking-[-0.05em]">{title}</h2>
      {reservations.map((reservation) => (
        <ReservationRow key={reservation.reservation_id} reservation={reservation} />
      ))}
    </section>
  );
}

export default async function ReservationsPage({ searchParams }: { searchParams: Promise<Params> }) {
  const params = await searchParams;
  const customers = await listCustomers();
  const customerId = readId(params.customer) || customers[0].customer_id;
  const [customer, reservations] = await Promise.all([
    findCustomer(customerId),
    getCustomerReservations(customerId),
  ]);

  return (
    <Page>
      <Header />
      <Title>Reservations</Title>
      <FormBar className="max-w-[520px] bg-soft">
        <SelectField
          label="Customer"
          name="customer"
          key={customerId}
          defaultValue={customerId}
          options={customers.map((c) => ({ value: c.customer_id, text: customerName(c) }))}
        />
        <Button>Show</Button>
      </FormBar>
      {customer && <CustomerFacts customer={customer} />}
      {reservations.length === 0 && <p className="text-2xl font-bold">No reservations yet.</p>}
      <Section title="Upcoming" reservations={reservations.filter((r) => r.upcoming).reverse()} />
      <Section title="Past" reservations={reservations.filter((r) => !r.upcoming)} />
    </Page>
  );
}
