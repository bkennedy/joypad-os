import { Section } from "@/components/section";

const nearby = [
  { name: "A. Rivera", rating: 4.9, eta: "8 min", base: "$42/hr" },
  { name: "M. Chen", rating: 4.8, eta: "11 min", base: "$38/hr" },
  { name: "K. Patel", rating: 4.95, eta: "14 min", base: "$45/hr" }
];

export default function SearchPage() {
  return (
    <>
      <Section title="Nearby Helpers" subtitle="Approximate map-first discovery before exact address reveal.">
        <div className="card" style={{ marginBottom: "1rem", minHeight: "180px" }}>
          <strong>Map Placeholder</strong>
          <p className="muted">Integrate Mapbox for geosearch, helper pins, and service area overlays.</p>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Helper</th>
              <th>Rating</th>
              <th>ETA</th>
              <th>Base</th>
            </tr>
          </thead>
          <tbody>
            {nearby.map((item) => (
              <tr key={item.name}>
                <td>{item.name}</td>
                <td>{item.rating}</td>
                <td>{item.eta}</td>
                <td>{item.base}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>
    </>
  );
}
