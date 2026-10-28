import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell, Card } from "@/components/AppShell";
import { holdings, portfolios, ttd } from "@/lib/demo-data";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — Change Up TT" },
      { name: "description", content: "Your TTSE stocks and securities bought with round-ups." },
      { property: "og:title", content: "Portfolio — Change Up TT" },
      { property: "og:description", content: "Track the stocks your spare change bought." },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  const [plan, setPlan] = useState("balanced");
  const total = holdings.reduce((s, h) => s + h.price * h.shares, 0);

  return (
    <AppShell title="Portfolio">
      <Card>
        <p className="text-sm text-muted-foreground">Portfolio value</p>
        <p className="font-display text-3xl font-bold">{ttd(total)}</p>
        <p className="text-sm font-semibold text-success">+{ttd(96.4)} (5.2%) all time</p>
        <div className="mt-4 flex h-3 overflow-hidden rounded-full">
          {holdings.map((h, i) => (
            <div
              key={h.symbol}
              style={{ width: `${((h.price * h.shares) / total) * 100}%`, opacity: 1 - i * 0.17 }}
              className={i % 2 ? "bg-ink" : "bg-primary"}
            />
          ))}
        </div>
      </Card>

      <div>
        <h2 className="mb-2 text-lg font-semibold">Holdings</h2>
        <Card className="divide-y p-0">
          {holdings.map((h) => (
            <div key={h.symbol} className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-[10px] font-bold text-accent-foreground">
                  {h.symbol}
                </div>
                <div>
                  <p className="text-sm font-semibold">{h.name}</p>
                  <p className="text-xs text-muted-foreground">{h.shares} shares · {ttd(h.price)}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold">{ttd(h.price * h.shares)}</p>
                <p className={`text-xs ${h.change < 0 ? "text-destructive" : "text-success"}`}>
                  {h.change > 0 ? "+" : ""}{h.change}%
                </p>
              </div>
            </div>
          ))}
        </Card>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold">Investment style</h2>
        <div className="space-y-2">
          {portfolios.map((p) => (
            <button
              key={p.id}
              onClick={() => setPlan(p.id)}
              className={`w-full rounded-2xl border p-4 text-left ${plan === p.id ? "border-primary bg-accent" : "bg-card"}`}
            >
              <p className="font-semibold">{p.name}</p>
              <p className="text-xs text-muted-foreground">{p.desc}</p>
            </button>
          ))}
        </div>
        <p className="mt-3 text-[11px] text-muted-foreground">
          Securities offered through Firstline Securities Ltd. Demo data only — not investment advice.
        </p>
      </div>
    </AppShell>
  );
}
