"use server";

import { redirect } from "next/navigation";
import { formatDateTime } from "@/lib/format";
import { createReservation, findConflict, findRenovation, findVenue } from "@/lib/repository";
import { readId, readSearch, toQuery } from "@/lib/search";

export type BookState = { error?: string; values?: Record<string, string> };

export async function book(_prev: BookState, formData: FormData): Promise<BookState> {
  const values = {
    customer: String(formData.get("customer") ?? ""),
    venue: String(formData.get("venue") ?? ""),
    people: String(formData.get("people") ?? ""),
    start: String(formData.get("start") ?? ""),
    end: String(formData.get("end") ?? ""),
  };
  const customerId = readId(values.customer);
  const venueId = readId(values.venue);
  const participants = Number(values.people);
  const { start, end } = values;

  if (!customerId || !venueId) return { error: "Pick a customer.", values };
  if (!Number.isInteger(participants) || participants < 1) {
    return { error: "People must be a whole number of at least 1.", values };
  }
  if (!start || !end) return { error: "Enter a start and an end.", values };
  if (end <= start) return { error: "End must be after start.", values };

  const venue = await findVenue(venueId);
  if (!venue) return { error: "Pick a venue.", values };
  if (participants > venue.capacity) {
    return { error: `Only ${venue.capacity} people fit in this venue.`, values };
  }
  if (await findRenovation(venueId, start, end)) {
    return { error: "This venue is under renovation during those dates.", values };
  }
  const conflict = await findConflict(venueId, start, end);
  if (conflict) {
    const times = `${formatDateTime(conflict.start_datetime)} to ${formatDateTime(conflict.end_datetime)}`;
    return { error: `Already booked ${times}.`, values };
  }

  const reservationId = await createReservation({
    customer_id: customerId,
    venue_id: venueId,
    number_of_participants: participants,
    start_datetime: start,
    end_datetime: end,
  });
  redirect(`/booked/${reservationId}?${toQuery(readSearch(values))}`);
}
