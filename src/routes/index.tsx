import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Zap } from "lucide-react";
import { AppShell, Card } from "@/components/AppShell";
import { purchases, roundUp, ttd } from "@/lib/demo-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Round-ups — Change Up TT" },
      { name: "description", content: "Round up every card purchase in Trinidad & Tobago and invest the spare change." },
      { property: "og:title", content: "Round-ups — Change Up TT" },
      { property: "og:description", content: "Invest your spare change in TTSE stocks via Firstline Securities." },
    ],
  }),
  component: Index,
});

function Index() {
  const [multiplier, setMultiplier] = useState(1);
  const pending = purchases.reduce((s, p) => s + roundUp(p.amount), 0) * multiplier;
  const [invested, setInvested] = useState(1842.6);
  const [pendingLeft, setPendingLeft] = useState<number | null>(null);
  const shown = pendingLeft ?? pending;

  return (
    <AppShell title="Round-ups">
      <div className="rounded-3xl bg-flag p-5 text-primary-foreground shadow-soft">
        <p className="text-sm opacity-80">Total invested</p>
        <p className="font-display text-4xl font-bold">{ttd(invested)}</p>
        <div className="mt-4 flex items-end justify-between">
          <div>
            <p className="text-xs opacity-80">Pending round-ups</p>
            <p className="font-display text-xl font-semibold">{ttd(shown)}</p>
          </div>
          <button
            disabled={shown === 0}
            onClick={() => { setInvested(invested + shown); setPendingLeft(0); }}
            className="flex items-center gap-1 rounded-full bg-card px-4 py-2 text-sm font-semibold text-foreground disabled:opacity-50"
          >
            <Zap className="h-4 w-4 text-primary" /> Invest now
          </button>
        </div>
        <p className="mt-3 text-[11px] opacity-70">Invested through Firstline Securities Ltd · demo</p>
      </div>

      <Card>
        <p className="mb-2 text-sm font-semibold">Round-up multiplier</p>
        <div className="grid grid-cols-4 gap-2">
          {[1, 2, 3, 5].map((m) => (
            <button
              key={m}
              onClick={() => { setMultiplier(m); setPendingLeft(null); }}
              className={`rounded-xl py-2 text-sm font-semibold ${m === multiplier ? "bg-ink text-ink-foreground" : "bg-muted"}`}
            >
              {m}x
            </button>
          ))}
        </div>
      </Card>

      <div>
        <h2 className="mb-2 text-lg font-semibold">Recent purchases</h2>
        <Card className="divide-y p-0">
          {purchases.map((p) => (
            <div key={p.id} className="flex items-center justify-between px-4 py-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{p.merchant}</p>
                <p className="text-xs text-muted-foreground">{p.date} · {p.card}</p>
              </div>
              <div className="text-right">
                <p className="text-sm">{ttd(p.amount)}</p>
                <p className="flex items-center justify-end text-xs font-semibold text-success">
                  <ArrowUpRight className="h-3 w-3" />+{ttd(roundUp(p.amount) * multiplier)}
                </p>
              </div>
            </div>
          ))}
        </Card>
      </div>
    </AppShell>
  );
}
