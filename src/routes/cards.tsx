import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus } from "lucide-react";
import { AppShell, Card } from "@/components/AppShell";
import { cards as initial } from "@/lib/demo-data";

export const Route = createFileRoute("/cards")({
  head: () => ({
    meta: [
      { title: "Linked cards — Change Up TT" },
      { name: "description", content: "Link your Trinidad & Tobago debit and credit cards to start rounding up." },
      { property: "og:title", content: "Linked cards — Change Up TT" },
      { property: "og:description", content: "Link local bank cards for automatic round-ups." },
    ],
  }),
  component: Cards,
});

const banks = ["Republic Bank", "First Citizens", "Scotiabank", "RBC Royal Bank", "JMMB Bank", "CIBC Caribbean"];

function Cards() {
  const [list, setList] = useState(initial);
  const [adding, setAdding] = useState(false);
  const [bank, setBank] = useState<string>("Republic Bank");
  const [last4, setLast4] = useState("");

  return (
    <AppShell title="Linked cards">
      {list.map((c) => (
        <div key={c.id} className={`rounded-3xl p-5 shadow-soft ${c.active ? "bg-ink text-ink-foreground" : "bg-muted text-muted-foreground"}`}>
          <div className="flex justify-between text-sm">
            <span className="font-semibold">{c.bank}</span>
            <span>{c.type}</span>
          </div>
          <p className="mt-8 font-display text-xl tracking-widest">•••• •••• •••• {c.last4}</p>
          <div className="mt-4 flex items-center justify-between text-xs">
            <span>{c.active ? "Rounding up" : "Paused"}</span>
            <button
              onClick={() => setList(list.map((x) => (x.id === c.id ? { ...x, active: !x.active } : x)))}
              className="rounded-full bg-primary px-3 py-1 font-semibold text-primary-foreground"
            >
              {c.active ? "Pause" : "Resume"}
            </button>
          </div>
        </div>
      ))}

      {adding ? (
        <Card className="space-y-3">
          <select value={bank} onChange={(e) => setBank(e.target.value)} className="w-full rounded-xl border bg-background p-3 text-sm">
            {banks.map((b) => <option key={b}>{b}</option>)}
          </select>
          <input
            value={last4}
            onChange={(e) => setLast4(e.target.value.replace(/\D/g, "").slice(0, 4))}
            placeholder="Last 4 digits"
            className="w-full rounded-xl border bg-background p-3 text-sm"
          />
          <button
            disabled={last4.length !== 4}
            onClick={() => {
              setList([...list, { id: Date.now(), bank, type: "Debit", last4, active: true }]);
              setAdding(false); setLast4("");
            }}
            className="w-full rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground disabled:opacity-50"
          >
            Link card
          </button>
        </Card>
      ) : (
        <button onClick={() => setAdding(true)} className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed py-5 text-sm font-semibold text-muted-foreground">
          <Plus className="h-4 w-4" /> Link a new card
        </button>
      )}
    </AppShell>
  );
}
