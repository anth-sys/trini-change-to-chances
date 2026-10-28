import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell, Card } from "@/components/AppShell";
import { ttd } from "@/lib/demo-data";

export const Route = createFileRoute("/goals")({
  head: () => ({
    meta: [
      { title: "Goals & settings — Change Up TT" },
      { name: "description", content: "Set savings goals and control how your round-ups are invested." },
      { property: "og:title", content: "Goals & settings — Change Up TT" },
      { property: "og:description", content: "Savings goals and round-up settings." },
    ],
  }),
  component: Goals,
});

const goals = [
  { name: "Carnival 2027", saved: 1240, target: 3000 },
  { name: "Emergency fund", saved: 602.6, target: 5000 },
];

function Goals() {
  const [weekly, setWeekly] = useState(50);
  const [auto, setAuto] = useState(true);
  const [threshold, setThreshold] = useState(25);

  return (
    <AppShell title="Goals & settings">
      {goals.map((g) => (
        <Card key={g.name}>
          <div className="flex justify-between">
            <p className="font-semibold">{g.name}</p>
            <p className="text-sm text-muted-foreground">{Math.round((g.saved / g.target) * 100)}%</p>
          </div>
          <div className="mt-3 h-2 rounded-full bg-muted">
            <div className="h-2 rounded-full bg-primary" style={{ width: `${(g.saved / g.target) * 100}%` }} />
          </div>
          <p className="mt-2 text-xs text-muted-foreground">{ttd(g.saved)} of {ttd(g.target)}</p>
        </Card>
      ))}

      <h2 className="text-lg font-semibold">Settings</h2>
      <Card className="space-y-5">
        <label className="flex items-center justify-between">
          <span className="text-sm font-semibold">Auto-invest round-ups</span>
          <input type="checkbox" checked={auto} onChange={(e) => setAuto(e.target.checked)} className="h-5 w-5 accent-primary" />
        </label>
        <div>
          <div className="flex justify-between text-sm">
            <span className="font-semibold">Invest when pending reaches</span>
            <span>{ttd(threshold)}</span>
          </div>
          <input type="range" min={10} max={200} step={5} value={threshold} onChange={(e) => setThreshold(+e.target.value)} className="w-full accent-primary" />
        </div>
        <div>
          <div className="flex justify-between text-sm">
            <span className="font-semibold">Weekly top-up</span>
            <span>{ttd(weekly)}</span>
          </div>
          <input type="range" min={0} max={500} step={10} value={weekly} onChange={(e) => setWeekly(+e.target.value)} className="w-full accent-primary" />
        </div>
      </Card>
      <Card>
        <p className="text-sm font-semibold">Brokerage account</p>
        <p className="text-xs text-muted-foreground">Firstline Securities Ltd · Account FSL-•••• 3307 (demo)</p>
      </Card>
    </AppShell>
  );
}
