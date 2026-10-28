import { createFileRoute } from "@tanstack/react-router";
import { useDemo } from "@/lib/demo-state";
import { AppShell, Card } from "@/components/AppShell";
import { ttd } from "@/lib/demo-data";

export const Route = createFileRoute("/later")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "RoundUp Later — Retirement with NIS" },
      { name: "description", content: "A TTSE retirement account that works alongside your NIS pension." },
      { property: "og:title", content: "RoundUp Later — Retirement with NIS" },
      { property: "og:description", content: "Project your combined NIS and TTSE retirement income." },
    ],
  }),
  component: Later,
});

function Later() {
  const { state, update } = useDemo();
  const { age, retireAt, monthly } = state;
  const years = Math.max(retireAt - age, 0);
  const r = 0.06 / 12;
  const n = years * 12;
  const pot = monthly * ((Math.pow(1 + r, n) - 1) / r || 0);
  const fromPortfolio = pot / (20 * 12);
  const nis = 3500;

  const slider = (label: string, v: number, set: (n: number) => void, min: number, max: number, step: number, fmt = (x: number) => String(x)) => (
    <div>
      <div className="flex justify-between text-sm"><span className="font-semibold">{label}</span><span>{fmt(v)}</span></div>
      <input aria-label={label} type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(+e.target.value)} className="w-full accent-primary" />
    </div>
  );

  return (
    <AppShell title="RoundUp Later">
      <div className="rounded-lg bg-ink p-5 text-ink-foreground shadow-soft">
        <p className="text-sm opacity-80">Projected monthly retirement income</p>
        <p className="font-display text-3xl font-bold">{ttd(fromPortfolio + nis)}</p>
        <div className="mt-4 flex h-3 overflow-hidden rounded-full">
          <div className="bg-primary" style={{ width: `${(fromPortfolio / (fromPortfolio + nis)) * 100}%` }} />
          <div className="flex-1 bg-muted" />
        </div>
        <div className="mt-2 flex justify-between text-xs">
          <span>Portfolio {ttd(fromPortfolio)}</span>
          <span>NIS (est.) {ttd(nis)}</span>
        </div>
      </div>
      <Card className="space-y-4">
        {slider("Your age", age, (age) => update({ age }), 18, 60, 1)}
        {slider("Retire at", retireAt, (retireAt) => update({ retireAt }), 50, 70, 1)}
        {slider("Monthly contribution", monthly, (monthly) => update({ monthly }), 0, 2000, 50, ttd)}
        <p className="text-xs text-muted-foreground">Illustrative only. NIS TT$3,500 is a sample, not a verified entitlement. Assumes 6% yearly growth, drawn over 20 years. Your portfolio complements — not replaces — your NIS entitlement.</p>
      </Card>
      <Card>
        <p className="text-sm font-semibold">BIR-aligned reporting</p>
        <p className="text-xs text-muted-foreground">Gold members get an annual T&T investment tax summary ready for their return.</p>
      </Card>
    </AppShell>
  );
}
