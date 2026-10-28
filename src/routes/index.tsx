import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Zap } from "lucide-react";
import { AppShell, Card, Pill } from "@/components/AppShell";
import { DAYS, MULTIPLIERS, investedRoundUp, purchases, ttd } from "@/lib/demo-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RoundUp TT — Invest your spare change in T&T" },
      { name: "description", content: "Round up every card purchase and invest the difference in TTSE stocks via Firstline Securities." },
      { property: "og:title", content: "RoundUp TT — Invest in T&T while you shop in T&T" },
      { property: "og:description", content: "Automatic round-ups into Trinidad & Tobago stocks. No commissions, no minimums." },
    ],
  }),
  component: Index,
});

function Index() {
  const [multiplier, setMultiplier] = useState<number>(1);
  const [skipDays, setSkipDays] = useState<string[]>(["Fri"]);
  const [invested, setInvested] = useState(1842.6);
  const [cleared, setCleared] = useState(false);
  const pending = cleared ? 0 : purchases.reduce((s, p) => s + investedRoundUp(p.amount, multiplier), 0);

  return (
    <AppShell title="Round-ups">
      <div className="rounded-3xl bg-flag p-5 text-primary-foreground shadow-soft">
        <p className="text-sm opacity-80">Total invested</p>
        <p className="font-display text-4xl font-bold">{ttd(invested)}</p>
        <div className="mt-4 flex items-end justify-between">
          <div>
            <p className="text-xs opacity-80">Pending round-ups</p>
            <p className="font-display text-xl font-semibold">{ttd(pending)}</p>
          </div>
          <button
            disabled={pending === 0}
            onClick={() => { setInvested(invested + pending); setCleared(true); }}
            className="flex items-center gap-1 rounded-full bg-card px-4 py-2 text-sm font-semibold text-foreground disabled:opacity-50"
          >
            <Zap className="h-4 w-4 text-primary" /> Invest now
          </button>
        </div>
        <p className="mt-3 text-[11px] opacity-80">Invest in T&T while you shop in T&T</p>
      </div>

      <Card className="space-y-4">
        <div>
          <p className="mb-2 text-sm font-semibold">Multiplier</p>
          <div className="grid grid-cols-4 gap-2">
            {MULTIPLIERS.map((m) => (
              <Pill key={m} active={m === multiplier} onClick={() => { setMultiplier(m); setCleared(false); }}>{m}x</Pill>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold">Smart Roundup Days</p>
          <p className="mb-2 text-xs text-muted-foreground">Pause investing on these days (e.g. salary day)</p>
          <div className="grid grid-cols-7 gap-1">
            {DAYS.map((d) => (
              <Pill key={d} active={skipDays.includes(d)} onClick={() => setSkipDays(skipDays.includes(d) ? skipDays.filter((x) => x !== d) : [...skipDays, d])}>
                <span className="text-xs">{d}</span>
              </Pill>
            ))}
          </div>
        </div>
        <p className="text-xs text-muted-foreground">Round-ups under TT$0.05 are skipped automatically.</p>
      </Card>

      <div>
        <h2 className="mb-2 text-lg font-semibold">Recent purchases</h2>
        <Card className="divide-y p-0">
          {purchases.map((p) => {
            const r = investedRoundUp(p.amount, multiplier);
            return (
              <div key={p.id} className="flex items-center justify-between px-4 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{p.merchant}</p>
                  <p className="text-xs text-muted-foreground">{p.date} · {p.card}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm">{ttd(p.amount)}</p>
                  {r === 0 ? (
                    <p className="text-xs text-muted-foreground">Skipped</p>
                  ) : (
                    <p className="flex items-center justify-end text-xs font-semibold text-success">
                      <ArrowUpRight className="h-3 w-3" />+{ttd(r)}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </Card>
      </div>
    </AppShell>
  );
}
