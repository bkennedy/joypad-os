import { Section } from "@/components/section";
import { platformConfig } from "@/config/platform";

export default function MemberDashboardPage() {
  return (
    <>
      <Section title={`${platformConfig.roles.member} Dashboard`} subtitle="Bookings, tracking, favorites, and support access.">
        <div className="grid-3">
          <div className="card">
            <div className="muted">Active Bookings</div>
            <div className="kpi">2</div>
          </div>
          <div className="card">
            <div className="muted">Recurring Jobs</div>
            <div className="kpi">1 weekly</div>
          </div>
          <div className="card">
            <div className="muted">Saved Helpers</div>
            <div className="kpi">6</div>
          </div>
        </div>
      </Section>
    </>
  );
}
