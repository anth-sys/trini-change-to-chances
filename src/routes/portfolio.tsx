import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Plus } from "lucide-react";
import { AppShell, Card, Disclaimer, Pill } from "@/components/AppShell";
import { holdings, portfolios, ttd, ttseStocks } from "@/lib/demo-data";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Invest — RoundUp TT" },
      { name: "description", content: "Automated TTSE portfolios plus DIY stock picks, executed by Firstline Securities." },
      { property: "og:title", content: "Invest — RoundUp TT" },
      { property: "og:description", content: "Automated portfolios and DIY TTSE stock selection in one app." },
    ],
  }),
  component: Portfolio,
});

const modes = ["Automated", "Blend", "DIY"] as const;

function Portfolio() {
  const [plan, setPlan] = useState("moderate");
  const [mode, setMode] = useState<(typeof modes)[number]>("Blend");
  const [picks, setPicks] = useState<string[]>(["MASSY", "NGL"]);
  const total = holdings.reduce((s, h) => s + h.price * h.shares, 0);

  return (
    <AppShell title="Invest">
      <Card>
        <p className="text-sm text-muted-foreground">Portfolio value</p>
        <p className="font-display text-3xl font-bold">{ttd(total)}</p>
        <p className="text-sm font-semibold text-success">+{ttd(96.4)} (5.2%) all time</p>
        <div className="mt-3 space-y-1">
          {holdings.map((h) => (
            <div key={h.symbol} className="flex justify-between text-sm">
              <span><b>{h.symbol}</b> <span className="text-muted-foreground">{h.shares} sh</span></span>
              <span>{ttd(h.price * h.shares)}</span>
            </div>
          ))}
        </div>
      </Card>

      <div>
        <h2 className="mb-2 text-lg font-semibold">Where round-ups go</h2>
        <div className="grid grid-cols-3 gap-2">
          {modes.map((m) => <Pill key={m} active={mode === m} onClick={() => setMode(m)}>{m}</Pill>)}
        </div>
      </div>

      {mode !== "DIY" && (
        <div className="space-y-2">
          {portfolios.map((p) => (
            <button key={p.id} onClick={() => setPlan(p.id)}
              className={`w-full rounded-2xl border p-3 text-left ${plan === p.id ? "border-primary bg-accent" : "bg-card"}`}>
              <p className="text-sm font-semibold">{p.name}</p>
              <p className="text-xs text-muted-foreground">{p.desc}</p>
            </button>
          ))}
        </div>
      )}

      {mode !== "Automated" && (
        <div>
          <h3 className="mb-2 font-semibold">Pick TTSE stocks</h3>
          <Card className="divide-y p-0">
            {ttseStocks.map((s) => {
              const on = picks.includes(s.symbol);
              return (
                <div key={s.symbol} className="flex items-center justify-between px-4 py-3">
                  <div>
                    <p className="text-sm font-semibold">{s.symbol} <span className="font-normal text-muted-foreground">· {s.name}</span></p>
                    <p className={`text-xs ${s.change < 0 ? "text-destructive" : "text-success"}`}>{ttd(s.price)} · {s.change > 0 ? "+" : ""}{s.change}%</p>
                  </div>
                  <button onClick={() => setPicks(on ? picks.filter((x) => x !== s.symbol) : [...picks, s.symbol])}
                    className={`flex h-8 w-8 items-center justify-center rounded-full ${on ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
                    {on ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </button>
                </div>
              );
            })}
          </Card>
          <p className="mt-2 text-xs text-muted-foreground">Showing 10 of 36 listed securities.</p>
        </div>
      )}
      <Disclaimer />
    </AppShell>
  );
}
