import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus } from "lucide-react";
import { AppShell, Card } from "@/components/AppShell";
import { useDemo } from "@/lib/demo-state";
import { Button } from "@/components/ui/button";
import { Feedback } from "@/components/Feedback";

export const Route = createFileRoute("/cards")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Linked cards — RoundUp TT" },
      { name: "description", content: "Link your Trinidad & Tobago debit and credit cards to start rounding up." },
      { property: "og:title", content: "Linked cards — RoundUp TT" },
      { property: "og:description", content: "Link local bank cards for automatic round-ups." },
    ],
  }),
  component: Cards,
});

const banks = ["Republic Bank", "First Citizens", "Scotiabank", "RBC Royal Bank", "JMMB Bank", "CIBC Caribbean"];

function Cards() {
  const { state, update } = useDemo();
  const list = state.cards;
  const [message, setMessage] = useState("");
  const [adding, setAdding] = useState(false);
  const [bank, setBank] = useState<string>("Republic Bank");
  const [last4, setLast4] = useState("");

  return (
    <AppShell title="Linked cards">
      <Feedback message={message} />
      {list.map((c) => (
        <div key={c.id} className={`rounded-lg p-5 shadow-soft ${c.active ? "bg-ink text-ink-foreground" : "bg-muted text-muted-foreground"}`}>
          <div className="flex justify-between text-sm">
            <span className="font-semibold">{c.bank}</span>
            <span>{c.type}</span>
          </div>
          <p className="mt-8 font-display text-xl tracking-widest">•••• •••• •••• {c.last4}</p>
          <div className="mt-4 flex items-center justify-between text-xs">
            <span>{c.active ? "Rounding up" : "Paused"}</span>
            <Button variant="outline"
              onClick={() => { update({ cards: list.map((x) => (x.id === c.id ? { ...x, active: !x.active } : x)) }); setMessage(`${c.bank} •• ${c.last4} ${c.active ? "paused" : "resumed"}.`); }}
              className="h-11 rounded-lg bg-card px-3 font-semibold text-foreground"
            >
              {c.active ? "Pause" : "Resume"}
            </Button>
          </div>
        </div>
      ))}

      {adding ? (
        <Card className="space-y-3">
          <label className="block text-sm font-semibold" htmlFor="bank">Bank</label>
          <select id="bank" value={bank} onChange={(e) => setBank(e.target.value)} className="w-full rounded-lg border bg-background p-3 text-sm">
            {banks.map((b) => <option key={b}>{b}</option>)}
          </select>
          <label className="block text-sm font-semibold" htmlFor="last4">Last 4 digits</label>
          <input id="last4" inputMode="numeric"
            value={last4}
            onChange={(e) => setLast4(e.target.value.replace(/\D/g, "").slice(0, 4))}
            placeholder="Last 4 digits"
            className="w-full rounded-lg border bg-background p-3 text-sm"
          />
          <Button variant="outline"
            disabled={last4.length !== 4}
            onClick={() => {
              update({ cards: [...list, { id: Date.now(), bank, type: "Debit", last4, active: true }] });
              setMessage(`${bank} •• ${last4} added as a demo card. No bank connection made.`);
              setAdding(false); setLast4("");
            }}
            className="h-11 w-full rounded-lg bg-primary py-3 text-sm font-semibold text-primary-foreground disabled:opacity-50"
          >
            Add demo card
          </Button>
          <Button variant="ghost" className="h-11 w-full" onClick={() => { setAdding(false); setLast4(""); }}>Cancel</Button>
        </Card>
      ) : (
        <Button variant="outline" onClick={() => setAdding(true)} className="flex h-auto w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed py-5 text-sm font-semibold text-muted-foreground">
          <Plus className="h-4 w-4" /> Add a demo card
        </Button>
      )}
    </AppShell>
  );
}
