import Button from "@/components/button";
import FormBar from "@/components/form-bar";
import Page from "@/components/page";
import Row from "@/components/row";
import StaffHeader from "@/components/staff-header";
import SelectField from "@/components/select-field";
import Title from "@/components/title";
import { agentName } from "@/lib/format";
import { getAgentVenues } from "@/lib/queries";
import { findAgentAmenities, listAgents } from "@/lib/repository";
import { readId, type Params } from "@/lib/search";

export default async function AgentsPage({ searchParams }: { searchParams: Promise<Params> }) {
  const params = await searchParams;
  const agents = await listAgents();
  const agentId = readId(params.agent) || agents[0].agent_id;
  const [venues, amenities] = await Promise.all([getAgentVenues(agentId), findAgentAmenities(agentId)]);

  return (
    <Page staff>
      <StaffHeader current="Agents" />
      <Title>Agents</Title>
      <FormBar className="max-w-[520px] bg-white">
        <SelectField
          label="Agent"
          name="agent"
          key={agentId}
          defaultValue={agentId}
          options={agents.map((a) => ({ value: a.agent_id, text: agentName(a) }))}
        />
        <Button>Show</Button>
      </FormBar>
      <main className="flex flex-col gap-3.5 pt-8">
        {venues.map((v) => (
          <Row
            key={v.venue_id}
            venueId={v.venue_id}
            title={v.venue_name}
            lines={[
              `${v.venue_type}, ${v.floor_area} sqm, ${v.capacity} people`,
              v.location,
              amenities
                .find((a) => a.venue_id === v.venue_id)!
                .venue_amenities.map((va) => `${va.quantity} ${va.amenity.amenity_type}`)
                .join(", "),
            ]}
            side={["Under renovation", v.under_renovation ? "Yes" : "No"]}
            active={!v.under_renovation}
          />
        ))}
      </main>
    </Page>
  );
}
