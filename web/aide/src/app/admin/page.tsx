import { Section } from "@/components/section";

const adminModules = [
  "Members",
  "Helpers",
  "Bookings",
  "Bids/Offers",
  "Payouts",
  "Disputes",
  "Verification",
  "Support Tickets",
  "Pricing Rules",
  "Categories",
  "Cities",
  "Content/Translations",
  "RBAC"
];

export default function AdminPage() {
  return (
    <>
      <Section title="Admin Dashboard" subtitle="Role-based operations console with manual helper approval in MVP.">
        <div className="grid-3">
          {adminModules.map((module) => (
            <article key={module} className="card">
              <strong>{module}</strong>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
