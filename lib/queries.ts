import { sql } from "@/lib/db";

export type FoundVenue = {
  venue_id: number;
  venue_name: string;
  floor_no: string;
  building_name: string;
  capacity: number;
  under_renovation: boolean;
  booked: boolean;
};

export type Reservation = {
  reservation_id: number;
  customer_id: number;
  venue_id: number;
  venue_name: string;
  venue_type: string;
  location: string;
  number_of_participants: number;
  month: string;
  day: string;
  start_text: string;
  end_text: string;
  agent_name: string;
  upcoming: boolean;
};

export type Booking = {
  reservation_id: number;
  customer_id: number;
  customer_name: string;
  venue_id: number;
  venue_name: string;
  number_of_participants: number;
  month: string;
  day: string;
  start_text: string;
  end_text: string;
  upcoming: boolean;
};

export type Renovation = {
  renovation_id: number;
  venue_id: number;
  venue_name: string;
  building_name: string;
  agent_name: string;
  start_text: string;
  end_text: string | null;
  description: string;
};

export type AgentVenue = {
  venue_id: number;
  venue_name: string;
  venue_type: string;
  location: string;
  floor_area: number;
  capacity: number;
  under_renovation: boolean;
};

export function findVenues(type: string, start: string, end: string) {
  return sql<FoundVenue[]>`
    SELECT v.venue_id, v.venue_name, v.floor_no, b.building_name, v.capacity,
           EXISTS (
             SELECT 1 FROM renovation rn
             WHERE rn.venue_id = v.venue_id
               AND rn.start_date <= CAST(${end} AS DATE)
               AND (rn.end_date IS NULL OR rn.end_date >= CAST(${start} AS DATE))
           ) AS under_renovation,
           EXISTS (
             SELECT 1 FROM reservation r
             WHERE r.venue_id = v.venue_id
               AND r.start_datetime < CAST(${end} AS TIMESTAMP)
               AND r.end_datetime > CAST(${start} AS TIMESTAMP)
           ) AS booked
    FROM venue v
    JOIN agent a ON a.agent_id = v.agent_id
    JOIN building b ON b.building_id = a.building_id
    WHERE ${type} = 'any' OR v.venue_type = ${type}
    ORDER BY v.capacity
  `;
}

export function getCustomerReservations(customerId: number) {
  return sql<Reservation[]>`
    SELECT r.reservation_id, r.customer_id, v.venue_id, v.venue_name, v.venue_type,
           v.floor_no || ' ' || b.building_name || ', ' || b.street_address || ', ' || b.city AS location,
           r.number_of_participants,
           to_char(r.start_datetime, 'Mon YYYY') AS month,
           to_char(r.start_datetime, 'FMDD') AS day,
           to_char(r.start_datetime, 'Mon FMDD, YYYY, FMHH12:MI AM') AS start_text,
           to_char(r.end_datetime, 'Mon FMDD, YYYY, FMHH12:MI AM') AS end_text,
           a.agent_first_name || ' ' || a.agent_last_name AS agent_name,
           r.end_datetime >= NOW() AS upcoming
    FROM reservation r
    JOIN venue v ON v.venue_id = r.venue_id
    JOIN agent a ON a.agent_id = v.agent_id
    JOIN building b ON b.building_id = a.building_id
    WHERE r.customer_id = ${customerId}
    ORDER BY r.start_datetime DESC
  `;
}

export function listBookings(when: string, type: string, venueId: number) {
  return sql<Booking[]>`
    SELECT r.reservation_id, c.customer_id,
           c.customer_last_name || ', ' || c.customer_first_name
             || COALESCE(' ' || c.customer_middle_initial || '.', '') AS customer_name,
           v.venue_id, v.venue_name, r.number_of_participants,
           to_char(r.start_datetime, 'Mon YYYY') AS month,
           to_char(r.start_datetime, 'FMDD') AS day,
           to_char(r.start_datetime, 'Mon FMDD, YYYY, FMHH12:MI AM') AS start_text,
           to_char(r.end_datetime, 'Mon FMDD, YYYY, FMHH12:MI AM') AS end_text,
           r.end_datetime >= NOW() AS upcoming
    FROM reservation r
    JOIN customer c ON c.customer_id = r.customer_id
    JOIN venue v ON v.venue_id = r.venue_id
    WHERE (${when} = 'all'
           OR (${when} = 'upcoming' AND r.end_datetime >= NOW())
           OR (${when} = 'past' AND r.end_datetime < NOW()))
      AND (${type} = 'any' OR v.venue_type = ${type})
      AND (${venueId} = 0 OR v.venue_id = ${venueId})
    ORDER BY r.start_datetime
  `;
}

export function renovationReport() {
  return sql<Renovation[]>`
    SELECT rn.renovation_id, v.venue_id, v.venue_name, b.building_name,
           a.agent_first_name || ' ' || a.agent_last_name AS agent_name,
           to_char(rn.start_date, 'Mon FMDD, YYYY') AS start_text,
           to_char(rn.end_date, 'Mon FMDD, YYYY') AS end_text,
           rn.description
    FROM renovation rn
    JOIN venue v ON v.venue_id = rn.venue_id
    JOIN agent a ON a.agent_id = v.agent_id
    JOIN building b ON b.building_id = a.building_id
    ORDER BY rn.start_date DESC
  `;
}

export function getAgentVenues(agentId: number) {
  return sql<AgentVenue[]>`
    SELECT v.venue_id, v.venue_name, v.venue_type,
           v.floor_no || ' ' || b.building_name || ', ' || b.street_address || ', ' || b.city AS location,
           CAST(v.floor_area AS FLOAT) AS floor_area, v.capacity,
           EXISTS (
             SELECT 1 FROM renovation rn
             WHERE rn.venue_id = v.venue_id AND rn.end_date IS NULL
           ) AS under_renovation
    FROM venue v
    JOIN agent a ON a.agent_id = v.agent_id
    JOIN building b ON b.building_id = a.building_id
    WHERE a.agent_id = ${agentId}
    ORDER BY v.venue_name
  `;
}
