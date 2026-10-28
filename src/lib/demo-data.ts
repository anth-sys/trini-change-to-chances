export const ttd = (n: number) =>
  "TT$" + n.toLocaleString("en-TT", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const roundUp = (amount: number) => +(Math.ceil(amount) - amount || 1).toFixed(2);

export type Purchase = { id: number; merchant: string; amount: number; date: string; card: string };

export const purchases: Purchase[] = [
  { id: 1, merchant: "Massy Stores, Westmoorings", amount: 247.35, date: "Today", card: "Republic Visa •• 4821" },
  { id: 2, merchant: "Royal Castle", amount: 68.5, date: "Today", card: "Republic Visa •• 4821" },
  { id: 3, merchant: "NP Gas Station", amount: 150.0, date: "Yesterday", card: "First Citizens Debit •• 1190" },
  { id: 4, merchant: "Pennywise Cosmetics", amount: 93.2, date: "Yesterday", card: "Republic Visa •• 4821" },
  { id: 5, merchant: "Doubles — Ali's, Curepe", amount: 14.0, date: "Mon", card: "First Citizens Debit •• 1190" },
  { id: 6, merchant: "Digicel Top-up", amount: 49.99, date: "Mon", card: "First Citizens Debit •• 1190" },
  { id: 7, merchant: "PriceSmart Chaguanas", amount: 612.75, date: "Sun", card: "Republic Visa •• 4821" },
  { id: 8, merchant: "TSTT Bill", amount: 318.4, date: "Sat", card: "Republic Visa •• 4821" },
];

export type Holding = { symbol: string; name: string; price: number; shares: number; change: number };

export const holdings: Holding[] = [
  { symbol: "MASSY", name: "Massy Holdings Ltd", price: 4.12, shares: 182.4, change: 0.8 },
  { symbol: "RFHL", name: "Republic Financial Holdings", price: 118.5, shares: 4.21, change: -0.3 },
  { symbol: "FIRST", name: "First Citizens Group", price: 46.9, shares: 9.8, change: 1.2 },
  { symbol: "AMCL", name: "ANSA McAL Ltd", price: 52.0, shares: 6.4, change: 0.0 },
  { symbol: "GHL", name: "Guardian Holdings Ltd", price: 18.75, shares: 14.2, change: 2.1 },
];

export const portfolios = [
  { id: "conservative", name: "Steady", desc: "Mostly bonds & money market funds" },
  { id: "balanced", name: "Balanced", desc: "Mix of TTSE blue chips and fixed income" },
  { id: "growth", name: "Growth", desc: "Mostly TTSE & regional equities" },
];

export const cards = [
  { id: 1, bank: "Republic Bank", type: "Visa Credit", last4: "4821", active: true },
  { id: 2, bank: "First Citizens", type: "Debit", last4: "1190", active: true },
];
