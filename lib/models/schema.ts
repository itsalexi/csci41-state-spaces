import { pgTable, integer, varchar, foreignKey, unique, check, numeric, date, timestamp, primaryKey } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"



export const building = pgTable("building", {
	building_id: integer().primaryKey().generatedAlwaysAsIdentity({ name: "building_building_id_seq", startWith: 1, increment: 1, minValue: 1, maxValue: 2147483647, cache: 1 }),
	building_name: varchar({ length: 100 }).notNull(),
	street_address: varchar({ length: 200 }).notNull(),
	city: varchar({ length: 100 }).notNull(),
});

export const agent = pgTable("agent", {
	agent_id: integer().primaryKey().generatedAlwaysAsIdentity({ name: "agent_agent_id_seq", startWith: 1, increment: 1, minValue: 1, maxValue: 2147483647, cache: 1 }),
	agent_last_name: varchar({ length: 50 }).notNull(),
	agent_first_name: varchar({ length: 50 }).notNull(),
	building_id: integer().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.building_id],
			foreignColumns: [building.building_id],
			name: "agent_building_id_fkey"
		}),
	unique("agent_unique_name").on(table.agent_last_name, table.agent_first_name),
]);

export const venue = pgTable("venue", {
	venue_id: integer().primaryKey().generatedAlwaysAsIdentity({ name: "venue_venue_id_seq", startWith: 1, increment: 1, minValue: 1, maxValue: 2147483647, cache: 1 }),
	venue_name: varchar({ length: 100 }).notNull(),
	venue_type: varchar({ length: 50 }).notNull(),
	floor_no: varchar({ length: 4 }).notNull(),
	floor_area: numeric({ precision: 8, scale:  2 }).notNull(),
	capacity: integer().notNull(),
	agent_id: integer().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.agent_id],
			foreignColumns: [agent.agent_id],
			name: "venue_agent_id_fkey"
		}),
	check("venue_floor_no_check", sql`((floor_no)::text = 'GF'::text) OR ((floor_no)::text ~~ '%F'::text)`),
	check("venue_floor_area_check", sql`floor_area > (0)::numeric`),
	check("venue_capacity_check", sql`capacity > 0`),
]);

export const amenity = pgTable("amenity", {
	amenity_id: integer().primaryKey().generatedAlwaysAsIdentity({ name: "amenity_amenity_id_seq", startWith: 1, increment: 1, minValue: 1, maxValue: 2147483647, cache: 1 }),
	amenity_type: varchar({ length: 50 }).notNull(),
	description: varchar({ length: 200 }).notNull(),
});

export const customer = pgTable("customer", {
	customer_id: integer().primaryKey().generatedAlwaysAsIdentity({ name: "customer_customer_id_seq", startWith: 1, increment: 1, minValue: 1, maxValue: 2147483647, cache: 1 }),
	customer_last_name: varchar({ length: 50 }).notNull(),
	customer_first_name: varchar({ length: 50 }).notNull(),
	customer_middle_initial: varchar({ length: 3 }),
	customer_birthdate: date().notNull(),
	customer_location: varchar({ length: 100 }).notNull(),
}, (table) => [
	check("customer_customer_birthdate_check", sql`customer_birthdate <= CURRENT_DATE`),
]);

export const reservation = pgTable("reservation", {
	reservation_id: integer().primaryKey().generatedAlwaysAsIdentity({ name: "reservation_reservation_id_seq", startWith: 1, increment: 1, minValue: 1, maxValue: 2147483647, cache: 1 }),
	customer_id: integer().notNull(),
	venue_id: integer().notNull(),
	number_of_participants: integer().notNull(),
	start_datetime: timestamp({ mode: 'string' }).notNull(),
	end_datetime: timestamp({ mode: 'string' }).notNull(),
}, (table) => [
	foreignKey({
			columns: [table.customer_id],
			foreignColumns: [customer.customer_id],
			name: "reservation_customer_id_fkey"
		}),
	foreignKey({
			columns: [table.venue_id],
			foreignColumns: [venue.venue_id],
			name: "reservation_venue_id_fkey"
		}),
	check("reservation_number_of_participants_check", sql`number_of_participants > 0`),
	check("reservation_valid_period", sql`end_datetime > start_datetime`),
]);

export const renovation = pgTable("renovation", {
	renovation_id: integer().primaryKey().generatedAlwaysAsIdentity({ name: "renovation_renovation_id_seq", startWith: 1, increment: 1, minValue: 1, maxValue: 2147483647, cache: 1 }),
	venue_id: integer().notNull(),
	start_date: date().notNull(),
	end_date: date(),
	description: varchar({ length: 300 }).notNull(),
}, (table) => [
	foreignKey({
			columns: [table.venue_id],
			foreignColumns: [venue.venue_id],
			name: "renovation_venue_id_fkey"
		}),
	check("renovation_check", sql`end_date >= start_date`),
]);

export const venue_amenity = pgTable("venue_amenity", {
	venue_id: integer().notNull(),
	amenity_id: integer().notNull(),
	quantity: integer().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.venue_id],
			foreignColumns: [venue.venue_id],
			name: "venue_amenity_venue_id_fkey"
		}),
	foreignKey({
			columns: [table.amenity_id],
			foreignColumns: [amenity.amenity_id],
			name: "venue_amenity_amenity_id_fkey"
		}),
	primaryKey({ columns: [table.venue_id, table.amenity_id], name: "venue_amenity_pkey"}),
	check("venue_amenity_quantity_check", sql`quantity > 0`),
]);
