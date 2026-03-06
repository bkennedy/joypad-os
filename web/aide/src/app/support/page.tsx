import { Section } from "@/components/section";
import { platformConfig } from "@/config/platform";

export default function SupportPage() {
  return (
    <>
      <Section title="Support Dashboard" subtitle="In-app chat and email/ticket operations. No phone support in MVP.">
        <div className="grid-2">
          <div className="card">
            <div className="muted">In-App Chat</div>
            <div className="kpi">{platformConfig.channels.supportChat ? "Enabled" : "Disabled"}</div>
          </div>
          <div className="card">
            <div className="muted">Email/Tickets</div>
            <div className="kpi">{platformConfig.channels.supportEmail ? "Enabled" : "Disabled"}</div>
          </div>
        </div>
      </Section>
    </>
  );
}
