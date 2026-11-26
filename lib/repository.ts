import { and, eq, gt, gte, isNull, lt, lte, or, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import { agent, customer, renovation, reservation, venue } from "@/lib/models/schema";

export type Customer = typeof customer.$inferSelect;

export function listVenues() {
  return db.query.venue.findMany({ orderBy: venue.venue_name });
}

export function listVenueTypes() {
  return db.selectDistinct({ venue_type: venue.venue_type }).from(venue).orderBy(venue.venue_type);
}

export function listCustomers() {
  return db.query.customer.findMany({ orderBy: [customer.customer_last_name, customer.customer_first_name] });
}

export function listAgents() {
  return db.query.agent.findMany({ orderBy: agent.agent_id });
}

export function findVenue(venueId: number) {
  return db.query.venue.findFirst({
    where: eq(venue.venue_id, venueId),
    with: {
      agent: { with: { building: true } },
      venue_amenities: { with: { amenity: true }, orderBy: (va) => va.amenity_id },
      renovations: { where: isNull(renovation.end_date) },
      reservations: {
        where: gte(reservation.end_datetime, sql`NOW()`),
        orderBy: reservation.start_datetime,
      },
    },
  });
}

export function findCustomer(customerId: number) {
  return db.query.customer.findFirst({ where: eq(customer.customer_id, customerId) });
}

export function findReservation(reservationId: number) {
  return db.query.reservation.findFirst({ where: eq(reservation.reservation_id, reservationId) });
}

export function findAgentAmenities(agentId: number) {
  return db.query.venue.findMany({
    where: eq(venue.agent_id, agentId),
    with: { venue_amenities: { with: { amenity: true }, orderBy: (va) => va.amenity_id } },
  });
}

export function findRenovation(venueId: number, start: string, end: string) {
  return db.query.renovation.findFirst({
    where: and(
      eq(renovation.venue_id, venueId),
      lte(renovation.start_date, end.slice(0, 10)),
      or(isNull(renovation.end_date), gte(renovation.end_date, start.slice(0, 10))),
    ),
  });
}

export function findConflict(venueId: number, start: string, end: string) {
  return db.query.reservation.findFirst({
    where: and(
      eq(reservation.venue_id, venueId),
      lt(reservation.start_datetime, end),
      gt(reservation.end_datetime, start),
    ),
    orderBy: reservation.start_datetime,
  });
}

export async function createReservation(values: typeof reservation.$inferInsert) {
  const [row] = await db.insert(reservation).values(values).returning();
  return row.reservation_id;
}

export async function createCustomer(values: typeof customer.$inferInsert) {
  const [row] = await db.insert(customer).values(values).returning();
  return row.customer_id;
}
