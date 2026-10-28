import { Link } from "@tanstack/react-router";
import { Home, PieChart, Landmark, Gift, User } from "lucide-react";
import type { ReactNode } from "react";

const tabs = [
  { to: "/", label: "Home", icon: Home },
  { to: "/portfolio", label: "Invest", icon: PieChart },
  { to: "/later", label: "Later", icon: Landmark },
  { to: "/rewards", label: "Earn", icon: Gift },
  { to: "/account", label: "Account", icon: User },
] as const;

export function AppShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col bg-background shadow-soft">
      <header className="flex items-center justify-between px-5 pt-6 pb-3">
        <div>
          <p className="text-xs font-semibold tracking-widest text-primary uppercase">RoundUp TT</p>
          <h1 className="text-2xl font-bold">{title}</h1>
        </div>
        <Link to="/account" className="flex h-10 w-10 items-center justify-center rounded-full bg-ink font-display text-sm font-bold text-ink-foreground">
          AF
        </Link>
      </header>
      <main className="flex-1 space-y-5 px-5 pb-28">{children}</main>
      <nav className="fixed bottom-0 left-1/2 w-full max-w-md -translate-x-1/2 border-t bg-card px-2 pb-3 pt-2">
        <ul className="grid grid-cols-5">
          {tabs.map(({ to, label, icon: Icon }) => (
            <li key={to}>
              <Link
                to={to}
                activeOptions={{ exact: true }}
                className="flex flex-col items-center gap-1 rounded-xl py-1.5 text-xs text-muted-foreground"
                activeProps={{ className: "text-primary font-semibold" }}
              >
                <Icon className="h-5 w-5" />
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-2xl border bg-card p-4 ${className}`}>{children}</section>;
}

export function Pill({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button onClick={onClick} className={`rounded-xl py-2 text-sm font-semibold ${active ? "bg-ink text-ink-foreground" : "bg-muted"}`}>
      {children}
    </button>
  );
}

export const Disclaimer = () => (
  <p className="text-[11px] text-muted-foreground">
    Trades executed by Firstline Securities Limited · TTSEC Reg ID C31 · 46 Agra St, St. James · (868) 628-1175. Demo data only — not investment advice.
  </p>
);
