import { relations } from "drizzle-orm/relations";
import { building, agent, venue, customer, reservation, renovation, venue_amenity, amenity } from "./schema";

export const agentRelations = relations(agent, ({one, many}) => ({
	building: one(building, {
		fields: [agent.building_id],
		references: [building.building_id]
	}),
	venues: many(venue),
}));

export const buildingRelations = relations(building, ({many}) => ({
	agents: many(agent),
}));

export const venueRelations = relations(venue, ({one, many}) => ({
	agent: one(agent, {
		fields: [venue.agent_id],
		references: [agent.agent_id]
	}),
	reservations: many(reservation),
	renovations: many(renovation),
	venue_amenities: many(venue_amenity),
}));

export const reservationRelations = relations(reservation, ({one}) => ({
	customer: one(customer, {
		fields: [reservation.customer_id],
		references: [customer.customer_id]
	}),
	venue: one(venue, {
		fields: [reservation.venue_id],
		references: [venue.venue_id]
	}),
}));

export const customerRelations = relations(customer, ({many}) => ({
	reservations: many(reservation),
}));

export const renovationRelations = relations(renovation, ({one}) => ({
	venue: one(venue, {
		fields: [renovation.venue_id],
		references: [venue.venue_id]
	}),
}));

export const venue_amenityRelations = relations(venue_amenity, ({one}) => ({
	venue: one(venue, {
		fields: [venue_amenity.venue_id],
		references: [venue.venue_id]
	}),
	amenity: one(amenity, {
		fields: [venue_amenity.amenity_id],
		references: [amenity.amenity_id]
	}),
}));

export const amenityRelations = relations(amenity, ({many}) => ({
	venue_amenities: many(venue_amenity),
}));