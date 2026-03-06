import { Section } from "@/components/section";
import { platformConfig } from "@/config/platform";

export default function HelperDashboardPage() {
  return (
    <>
      <Section
        title={`${platformConfig.roles.helper} Dashboard`}
        subtitle="Application status, jobs, earnings, service area, and payout settings."
      >
        <div className="grid-2">
          <div className="card">
            <strong>Onboarding</strong>
            <p className="muted">Profile, ID verification, background check, admin approval, activation.</p>
          </div>
          <div className="card">
            <strong>Earnings</strong>
            <p className="muted">Weekly default payout with instant cash-out option.</p>
          </div>
        </div>
      </Section>
    </>
  );
}
