// Seed data for DEMO_MODE. Balances are fabricated for demo purposes and the
// calendar is sparsely populated with a few generic conferences/holidays so the
// UI has something to show. Federal holidays come from lib/holidays.js and
// don't need explicit entries.

// Anchor values + as-of dates. Anchored at "today" so the displayed balances
// match these numbers directly (no projection drift) when the demo loads.
export const DEMO_BALANCES = {
  pass_balance: 30,
  cash_balance: 50,
  card_as_of:   '2026-04-29',
  fund_balance: 180.00,
  fund_as_of:   '2026-04-29',
  annual_balance: 92.5,
  annual_as_of:   '2026-04-29',
  sick_balance: 168.0,
  sick_as_of:   '2026-04-29',
};

// Sparse calendar overrides — only days that differ from the default rule.
// A handful of generic conferences and a non-federal closure across the next
// ~8 months. Federal holidays (Memorial Day, Juneteenth, July 4th, Labor Day,
// Thanksgiving, Christmas week) are auto-resolved by lib/holidays.js.
export const DEMO_CALENDAR = [
  // Generic conference — late spring
  { date: '2026-06-08', commute_override: 'no', annual_used: 0, sick_used: 0, kind: 'conference', notes: 'Regional planning conference' },
  { date: '2026-06-09', commute_override: 'no', annual_used: 0, sick_used: 0, kind: 'conference', notes: 'Regional planning conference' },
  { date: '2026-06-10', commute_override: 'no', annual_used: 0, sick_used: 0, kind: 'conference', notes: 'Regional planning conference' },
  // Generic conference — fall
  { date: '2026-10-19', commute_override: 'no', annual_used: 0, sick_used: 0, kind: 'conference', notes: 'Annual industry summit' },
  { date: '2026-10-20', commute_override: 'no', annual_used: 0, sick_used: 0, kind: 'conference', notes: 'Annual industry summit' },
  // Non-federal office closure
  { date: '2026-12-24', commute_override: 'no', annual_used: 0, sick_used: 0, kind: 'holiday', notes: 'Office closed (Christmas Eve)' },
];

export const DEMO_RELOAD_LOG = [];
