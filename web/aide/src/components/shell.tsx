import Link from "next/link";
import { ReactNode } from "react";
import { platformConfig } from "@/config/platform";
import { primaryNav } from "@/config/navigation";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="topbar">
        <div className="container topbar-inner">
          <Link href="/" className="brand">
            {platformConfig.brandName}
          </Link>
          <nav>
            <ul className="nav-list">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
      <main className="page">
        <div className="container">{children}</div>
      </main>
      <footer className="footer">
        <div className="container">
          {platformConfig.brandName} marketplace shell. Branding and role naming are config-driven.
        </div>
      </footer>
    </>
  );
}
