import Row from "@/components/row";
import type { Reservation } from "@/lib/queries";

export default function ReservationRow({ reservation: r }: { reservation: Reservation }) {
  return (
    <Row
      venueId={r.venue_id}
      title={r.venue_name}
      lines={[`${r.venue_type}, ${r.number_of_participants} people`, r.location, `Agent: ${r.agent_name}`]}
      side={[r.start_text, `to ${r.end_text}`]}
      month={r.month}
      day={r.day}
      active={r.upcoming}
      background="#F6F6F4"
    />
  );
}
