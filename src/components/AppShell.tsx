import { Link } from "@tanstack/react-router";
import { Home, PieChart, Landmark, Gift, User, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";

const tabs = [
  { to: "/", label: "Home", icon: Home },
  { to: "/portfolio", label: "Invest", icon: PieChart },
  { to: "/later", label: "Later", icon: Landmark },
  { to: "/rewards", label: "Earn", icon: Gift },
  { to: "/account", label: "Account", icon: User },
] as const;

export function AppShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mx-auto flex min-h-screen max-w-2xl flex-col bg-background">
      <header className="flex items-center justify-between px-5 pt-6 pb-5 sm:px-8">
        <div>
          <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold"><span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground"><ArrowUpRight className="size-5" /></span>RoundUp TT</Link>
          <h1 className="mt-4 text-2xl font-bold">{title}</h1>
        </div>
        <Link to="/account" aria-label="Your account" className="flex h-11 w-11 items-center justify-center rounded-full border bg-card font-display text-sm font-bold text-foreground">
          AF
        </Link>
      </header>
      <main className="flex-1 space-y-6 px-5 pb-28 sm:px-8"><p className="flex items-center justify-between border-b pb-3 text-xs text-muted-foreground"><span className="font-semibold">DEMO · No real money</span><span>Sample figures</span></p>{children}</main>
      <nav aria-label="Main navigation" className="fixed bottom-0 left-1/2 z-10 w-full max-w-2xl -translate-x-1/2 border-t bg-card px-2 pb-3 pt-2">
        <ul className="grid grid-cols-5">
          {tabs.map(({ to, label, icon: Icon }) => (
            <li key={to}>
              <Link
                to={to}
                activeOptions={{ exact: true }}
                className="flex min-h-12 flex-col items-center gap-1 rounded-lg py-1.5 text-xs text-muted-foreground transition-colors hover:bg-muted"
                activeProps={{ className: "text-primary font-semibold bg-accent", "aria-current": "page" }}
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
  return <section className={`py-4 ${className}`}>{children}</section>;
}

export function Pill({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <Button variant={active ? "secondary" : "ghost"} aria-pressed={active} onClick={onClick} className={`h-11 px-1 text-sm font-semibold ${active ? "bg-ink text-ink-foreground hover:bg-ink/90" : "bg-muted"}`}>
      {children}
    </Button>
  );
}

export const Disclaimer = () => (
  <p className="text-[11px] text-muted-foreground">
    Trades executed by Firstline Securities Limited · TTSEC Reg ID C31 · 46 Agra St, St. James · (868) 628-1175. Demo data only — not investment advice.
  </p>
);
