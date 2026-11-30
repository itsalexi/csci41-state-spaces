import Page from "@/components/page";
import Row from "@/components/row";
import StaffHeader from "@/components/staff-header";
import Title from "@/components/title";
import { renovationReport } from "@/lib/queries";

export default async function RenovationsPage() {
  const renovations = await renovationReport();

  return (
    <Page staff>
      <StaffHeader current="Renovations" />
      <Title>Renovations</Title>
      <main className="flex flex-col gap-3.5">
        {renovations.map((r) => (
          <Row
            key={r.renovation_id}
            venueId={r.venue_id}
            title={r.venue_name}
            lines={[r.description, `${r.building_name}, agent ${r.agent_name}`]}
            side={[r.start_text, r.end_text ? `to ${r.end_text}` : "Ongoing"]}
            active={!r.end_text}
          />
        ))}
      </main>
    </Page>
  );
}
