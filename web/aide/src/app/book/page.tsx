import { Section } from "@/components/section";
import { platformConfig } from "@/config/platform";

export default function BookPage() {
  return (
    <>
      <Section
        title="Create Booking Request"
        subtitle="Supports ASAP and scheduled flows, estimate + member budget, and optional bid flow."
      >
        <div className="grid-2">
          <div className="card">
            <strong>Request Inputs</strong>
            <ul className="muted">
              <li>Category and task details</li>
              <li>Approximate location</li>
              <li>ASAP or schedule time</li>
              <li>Media upload (photos/videos)</li>
            </ul>
          </div>
          <div className="card">
            <strong>Pricing & Match Inputs</strong>
            <ul className="muted">
              <li>Platform estimate</li>
              <li>{platformConfig.roles.member}-entered budget</li>
              <li>Auto-match + helper alternatives</li>
              <li>Instant book or post for bids</li>
            </ul>
          </div>
        </div>
      </Section>
    </>
  );
}
