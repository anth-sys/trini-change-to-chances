import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronRight, ShieldCheck } from "lucide-react";
import { AppShell, Card, Disclaimer } from "@/components/AppShell";
import { BALANCE_PROTECTION_TTD, plans, ttd } from "@/lib/demo-data";

export const Route = createFileRoute("/account")({
  head: () => ({
    meta: [
      { title: "Account & plans — RoundUp TT" },
      { name: "description", content: "Bronze, Silver and Gold plans from TT$9 a month." },
      { property: "og:title", content: "Account & plans — RoundUp TT" },
      { property: "og:description", content: "Flat monthly plans with Balance Protection for small balances." },
    ],
  }),
  component: Account,
});

function Account() {
  const [current, setCurrent] = useState("silver");

  return (
    <AppShell title="Account">
      <Link to="/cards" className="flex items-center justify-between rounded-2xl border bg-card p-4">
        <div>
          <p className="text-sm font-semibold">Linked cards</p>
          <p className="text-xs text-muted-foreground">2 cards rounding up</p>
        </div>
        <ChevronRight className="h-5 w-5 text-muted-foreground" />
      </Link>

      <h2 className="text-lg font-semibold">Your plan</h2>
      <div className="space-y-3">
        {plans.map((p) => (
          <button key={p.id} onClick={() => setCurrent(p.id)}
            className={`w-full rounded-2xl border p-4 text-left ${current === p.id ? "border-primary bg-accent" : "bg-card"}`}>
            <div className="flex items-baseline justify-between">
              <p className="font-display text-lg font-bold">{p.name}</p>
              <p className="text-sm"><b>TT${p.price}</b>/mo <span className="text-xs text-muted-foreground">(~US${p.usd})</span></p>
            </div>
            <ul className="mt-2 space-y-0.5 text-xs text-muted-foreground">
              {p.features.map((f) => <li key={f}>• {f}</li>)}
            </ul>
          </button>
        ))}
      </div>

      <Card className="flex gap-3">
        <ShieldCheck className="h-6 w-6 shrink-0 text-success" />
        <div>
          <p className="text-sm font-semibold">Balance Protection Rule</p>
          <p className="text-xs text-muted-foreground">Your subscription pauses automatically if your portfolio falls below {ttd(BALANCE_PROTECTION_TTD)}.</p>
        </div>
      </Card>

      <Card>
        <p className="text-sm font-semibold">RoundUp Banking debit card</p>
        <p className="text-xs text-muted-foreground">Coming soon with our local bank partner — every swipe triggers a round-up.</p>
      </Card>
      <Card>
        <p className="text-sm font-semibold">Local support</p>
        <p className="text-xs text-muted-foreground">Talk to a T&T-based person by phone · invest@rounduptt.com</p>
      </Card>
      <Disclaimer />
    </AppShell>
  );
}
