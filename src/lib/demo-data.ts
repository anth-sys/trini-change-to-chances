export const ttd = (n: number) =>
  "TT$" + n.toLocaleString("en-TT", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** Spare change to the next whole dollar; whole-dollar purchases round up TT$1. */
export const roundUp = (amount: number) => +(Math.ceil(amount) - amount || 1).toFixed(2);

/** Round-up actually invested: skipped when below the minimum skip threshold. */
export const investedRoundUp = (amount: number, multiplier: number, skipBelow = 0.05) => {
  const r = roundUp(amount);
  return r < skipBelow ? 0 : +(r * multiplier).toFixed(2);
};

export const MULTIPLIERS = [1, 2, 3, 10] as const;
export const BALANCE_PROTECTION_TTD = 50;

/** Subscription is paused automatically while the portfolio is under TT$50. */
export const subscriptionPaused = (balance: number) => balance < BALANCE_PROTECTION_TTD;

export type Purchase = { id: number; merchant: string; amount: number; date: string; card: string };

export const purchases: Purchase[] = [
  { id: 1, merchant: "Massy Stores, Westmoorings", amount: 247.35, date: "Today", card: "Republic Visa •• 4821" },
  { id: 2, merchant: "KFC TT, Ariapita Ave", amount: 68.5, date: "Today", card: "Republic Visa •• 4821" },
  { id: 3, merchant: "NP Gas Station", amount: 150.0, date: "Yesterday", card: "First Citizens Debit •• 1190" },
  { id: 4, merchant: "bmobile Top-up", amount: 49.97, date: "Yesterday", card: "First Citizens Debit •• 1190" },
  { id: 5, merchant: "Doubles — Ali's, Curepe", amount: 14.0, date: "Mon", card: "First Citizens Debit •• 1190" },
  { id: 6, merchant: "Courts TT, Chaguanas", amount: 899.99, date: "Mon", card: "Republic Visa •• 4821" },
  { id: 7, merchant: "PriceSmart Chaguanas", amount: 612.75, date: "Sun", card: "Republic Visa •• 4821" },
  { id: 8, merchant: "Digicel Bill", amount: 318.4, date: "Sat", card: "Republic Visa •• 4821" },
];

export type Stock = { symbol: string; name: string; price: number; change: number };

export const ttseStocks: Stock[] = [
  { symbol: "RFHL", name: "Republic Financial Holdings", price: 118.5, change: -0.3 },
  { symbol: "MASSY", name: "Massy Holdings Ltd", price: 4.12, change: 0.8 },
  { symbol: "NGL", name: "TT NGL Ltd", price: 14.6, change: 1.5 },
  { symbol: "FCG", name: "First Citizens Group", price: 46.9, change: 1.2 },
  { symbol: "UCL", name: "Unilever Caribbean", price: 9.9, change: 0.0 },
  { symbol: "AMCL", name: "ANSA McAL Ltd", price: 52.0, change: 0.0 },
  { symbol: "GHL", name: "Guardian Holdings Ltd", price: 18.75, change: 2.1 },
  { symbol: "NEL", name: "National Enterprises Ltd", price: 3.5, change: -0.6 },
  { symbol: "AHL", name: "Angostura Holdings", price: 16.2, change: 0.4 },
  { symbol: "SBTT", name: "Scotiabank TT", price: 63.0, change: -0.2 },
];

export const holdings = [
  { symbol: "MASSY", shares: 182.4 },
  { symbol: "RFHL", shares: 4.21 },
  { symbol: "FCG", shares: 9.8 },
  { symbol: "NGL", shares: 22.1 },
  { symbol: "GHL", shares: 14.2 },
].map((h) => ({ ...h, ...ttseStocks.find((s) => s.symbol === h.symbol)! }));

export const portfolios = [
  { id: "conservative", name: "Conservative", desc: "Mostly bonds & money market funds" },
  { id: "mod-conservative", name: "Moderately Conservative", desc: "Fixed income with some TTSE blue chips" },
  { id: "moderate", name: "Moderate", desc: "Even mix of TTSE equities and fixed income" },
  { id: "mod-aggressive", name: "Moderately Aggressive", desc: "Mostly TTSE equities" },
  { id: "aggressive", name: "Aggressive", desc: "All TTSE equities, highest growth potential" },
];

export const plans = [
  { id: "bronze", name: "Bronze", price: 9, usd: "1.30", features: ["Invest account", "1 card", "3 portfolio options", "Round-ups + recurring deposits", "Balance Protection Rule"] },
  { id: "silver", name: "Silver", price: 25, usd: "3.65", features: ["RoundUp Banking debit card (on bank launch)", "Later retirement account", "Unlimited cards", "All portfolios + DIY stock picks", "Earn rewards"] },
  { id: "gold", name: "Gold", price: 55, usd: "8.00", features: ["Family accounts (4 children)", "Quarterly Firstline advisor review", "Annual BIR tax summary", "Real-time alerts", "TTSE IPO access"] },
];

export const earnPartners = [
  { name: "Massy Stores", offer: "2% back invested" },
  { name: "bmobile", offer: "TT$5 per top-up over TT$100" },
  { name: "KFC TT", offer: "3% back invested" },
  { name: "Digicel", offer: "TT$10 on bill pay" },
  { name: "Courts TT", offer: "1.5% back invested" },
];

export const lessons = [
  { title: "What is the TTSE?", mins: 4, done: true },
  { title: "Dividends & BIR: what you owe", mins: 6, done: true },
  { title: "How NIS and your portfolio work together", mins: 5, done: false },
  { title: "Risk: picking a portfolio that fits you", mins: 5, done: false },
];

export const cards = [
  { id: 1, bank: "Republic Bank", type: "Visa Credit", last4: "4821", active: true },
  { id: 2, bank: "First Citizens", type: "Debit", last4: "1190", active: true },
];

export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
