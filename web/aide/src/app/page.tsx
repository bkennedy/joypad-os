import { Section } from "@/components/section";
import { platformConfig } from "@/config/platform";

export default function HomePage() {
  return (
    <>
      <div className="hero" style={{ marginBottom: "1.4rem" }}>
        <div>
          <span className="badge">Premium Local Services</span>
          <h1 className="h1" style={{ marginTop: "0.6rem" }}>
            {platformConfig.brandName} moves local help at city speed.
          </h1>
          <p className="muted">
            On-demand + scheduled bookings, auto-match + bidding, live tracking, and verified helpers.
          </p>
        </div>
        <div className="card">
          <div className="grid-2">
            <div>
              <div className="muted">Launch City</div>
              <div className="kpi">{platformConfig.launchCity}</div>
            </div>
            <div>
              <div className="muted">Coverage Model</div>
              <div className="kpi">{platformConfig.supportsAnyCity ? "Any City" : "Single City"}</div>
            </div>
          </div>
          <div style={{ marginTop: "0.8rem" }} className="muted">
            Core roles: {platformConfig.roles.member} and {platformConfig.roles.helper}
          </div>
        </div>
      </div>

      <Section
        title="Service Categories"
        subtitle="Seed taxonomy is editable in one config module."
      >
        <div className="grid-3">
          {platformConfig.categorySeed.map((category) => (
            <article key={category} className="card">
              <strong>{category}</strong>
            </article>
          ))}
        </div>
      </Section>

      <Section
        title="MVP Surface"
        subtitle="Web app includes member/helper/admin/support tracks with shared operational model."
      >
        <div className="grid-3">
          <div className="card">
            <strong>{platformConfig.roles.member} App</strong>
            <p className="muted">Book now, schedule later, bid flow, map visibility, recurring jobs, favorites.</p>
          </div>
          <div className="card">
            <strong>{platformConfig.roles.helper} App</strong>
            <p className="muted">Application, verification, availability, service radius, pricing, payouts.</p>
          </div>
          <div className="card">
            <strong>Operations</strong>
            <p className="muted">Admin RBAC, disputes, verification approvals, payouts, support queues.</p>
          </div>
        </div>
      </Section>
    </>
  );
}
