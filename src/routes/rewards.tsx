import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useDemo } from "@/lib/demo-state";
import { Button } from "@/components/ui/button";
import { Feedback } from "@/components/Feedback";
import { BookOpen, CheckCircle2 } from "lucide-react";
import { AppShell, Card } from "@/components/AppShell";
import { earnPartners, lessons as initial } from "@/lib/demo-data";

export const Route = createFileRoute("/rewards")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Earn & Learn — RoundUp TT" },
      { name: "description", content: "Bonus investments from T&T brands and paid-to-learn lessons." },
      { property: "og:title", content: "Earn & Learn — RoundUp TT" },
      { property: "og:description", content: "Get bonus investments from local brands and TT$1 per lesson." },
    ],
  }),
  component: Rewards,
});

function Rewards() {
  const { state, update } = useDemo();
  const showPromos = state.showPromos;
  const lessons = initial.map((l, i) => ({ ...l, done: state.completedLessons.includes(i) }));
  const [message, setMessage] = useState("");
  const earned = lessons.filter((l) => l.done).length;

  return (
    <AppShell title="Earn & Learn">
      <Feedback message={message} />
      <p className="text-xs text-muted-foreground">Sample partner offers and lesson bonuses · not redeemable.</p>
      <div>
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-lg font-semibold">RoundUp Earn</h2>
          <label className="flex items-center gap-2 text-xs">
            Show promotions
            <input type="checkbox" checked={showPromos} onChange={(e) => update({ showPromos: e.target.checked })} className="accent-primary" />
          </label>
        </div>
        {showPromos ? (
          <Card className="divide-y p-0">
            {earnPartners.map((p) => (
              <div key={p.name} className="flex items-center justify-between px-4 py-3">
                <div>
                  <p className="text-sm font-semibold">{p.name}</p>
                  <p className="text-xs text-success">{p.offer}</p>
                </div>
                <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] text-muted-foreground">Sample offer</span>
              </div>
            ))}
          </Card>
        ) : (
          <Card><p className="text-sm text-muted-foreground">Promotions hidden. Demo offers are not redeemable.</p></Card>
        )}
      </div>

      <div>
        <h2 className="mb-1 text-lg font-semibold">RoundUp Learn</h2>
        <p className="mb-2 text-xs text-muted-foreground">Earn a TT$1 bonus investment for each lesson · {earned} earned so far</p>
        <div className="space-y-2">
          {lessons.map((l, i) => (
            <Button variant="outline" disabled={l.done} key={l.title} onClick={() => { update({ completedLessons: [...state.completedLessons, i] }); setMessage("Lesson marked complete in this demo. No real bonus credited."); }}
              className="flex h-auto w-full items-center gap-3 whitespace-normal rounded-lg border bg-card p-3 text-left">
              {l.done ? <CheckCircle2 className="h-5 w-5 text-success" /> : <BookOpen className="h-5 w-5 text-primary" />}
              <div className="flex-1">
                <p className="text-sm font-semibold">{l.title}</p>
                <p className="text-xs text-muted-foreground">{l.mins} min{l.done ? " · Complete · TT$1 demo bonus" : ""}</p>
              </div>
            </Button>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
