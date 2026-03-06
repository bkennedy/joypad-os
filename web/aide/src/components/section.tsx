import { ReactNode } from "react";

export function Section({
  title,
  subtitle,
  children
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <section style={{ marginBottom: "1.5rem" }}>
      <h2 style={{ marginBottom: "0.35rem" }}>{title}</h2>
      {subtitle ? <p className="muted">{subtitle}</p> : null}
      {children}
    </section>
  );
}
