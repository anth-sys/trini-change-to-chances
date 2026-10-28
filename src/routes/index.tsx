import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { AppShell, Pill } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Feedback } from "@/components/Feedback";
import { DAYS, MULTIPLIERS, purchases, ttd } from "@/lib/demo-data";
import { pendingAmount, purchaseStatus, useDemo } from "@/lib/demo-state";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Home — RoundUp TT spare-change investing" },
    { name: "description", content: "Track demo round-ups, pending investments and your Trinidad & Tobago investment preferences." },
    { property: "og:title", content: "Home — RoundUp TT spare-change investing" },
    { property: "og:description", content: "A demo of spare-change investing in Trinidad & Tobago through Firstline Securities." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }), component: Index,
});

function Index() {
  const { state, update, invest } = useDemo();
  const [message, setMessage] = useState("");
  const pending = pendingAmount(state);
  const paused = purchases.filter(p => purchaseStatus(state, p).status.includes("paused")).length;
  return <AppShell title="Your overview">
    <section className="border-b pb-6">
      <p className="text-sm text-muted-foreground">Total invested · demo</p>
      <p className="mt-1 font-display text-4xl font-bold tabular-nums">{ttd(state.totalInvested)}</p>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <div><p className="text-xs text-muted-foreground">Next investment · pending</p><p className="mt-1 font-display text-2xl font-semibold tabular-nums">{ttd(pending)}</p></div>
        <Button className="h-11" disabled={pending === 0} onClick={() => { invest(); setMessage(`${ttd(pending)} invested in your demo account. No real money moved.`); }}><ArrowUpRight />Invest now</Button>
      </div>
      <div className="mt-3"><Feedback message={message} /></div>
      {pending === 0 && <p className="mt-2 text-xs text-muted-foreground">No round-ups ready to invest.</p>}
      {paused > 0 && <p className="mt-2 text-xs text-muted-foreground">{paused} purchase round-up{paused === 1 ? "" : "s"} paused by your card or day settings.</p>}
    </section>
    <section className="space-y-5">
      <div><h2 className="mb-3 text-base font-semibold">Round-up multiplier</h2><div className="grid grid-cols-4 gap-2">{MULTIPLIERS.map(m => <Pill key={m} active={m === state.multiplier} onClick={() => { update({ multiplier: m }); setMessage(`Multiplier set to ${m}x for uninvested round-ups.`); }}>{m}x</Pill>)}</div></div>
      <div><div className="mb-3 flex items-center justify-between"><h2 className="text-base font-semibold">Smart Roundup Days</h2><span className="text-xs text-muted-foreground">Paused days</span></div><div className="grid grid-cols-7 gap-1">{DAYS.map(d => <Pill key={d} active={state.skipDays.includes(d)} onClick={() => { const active = state.skipDays.includes(d); update({ skipDays: active ? state.skipDays.filter(x => x !== d) : [...state.skipDays, d] }); setMessage(`${d} round-ups ${active ? "resumed" : "paused"}.`); }}><span className="text-xs">{d}</span></Pill>)}</div></div>
      <p className="text-xs text-muted-foreground">Round-ups below TT$0.05 are skipped. Demo “Today” is Wednesday.</p>
    </section>
    <section><h2 className="mb-2 text-lg font-semibold">Recent purchases</h2><div className="divide-y border-t">{purchases.map(p => { const result = purchaseStatus(state, p); return <div key={p.id} className="flex items-start justify-between gap-3 py-4"><div className="min-w-0"><p className="text-sm font-semibold">{p.merchant}</p><p className="mt-1 text-xs text-muted-foreground">{p.date} · {p.card}</p></div><div className="shrink-0 text-right"><p className="text-sm tabular-nums">{ttd(p.amount)}</p><p className={`mt-1 flex items-center justify-end gap-1 text-xs ${result.status === "Invested" ? "text-success" : "text-muted-foreground"}`}>{result.status === "Invested" && <CheckCircle2 className="size-3" />}{result.status}</p>{result.amount > 0 && <p className="text-xs tabular-nums">+{ttd(result.amount)}</p>}{result.status === "Skipped" && <p className="text-xs text-muted-foreground">Below TT$0.05</p>}</div></div>; })}</div></section>
  </AppShell>;
}
