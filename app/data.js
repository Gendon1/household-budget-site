// Hearth Ledger — seed data for the Hartley household, November 2026.
// Every figure on the site comes from this file (plus whatever the household
// adds while using it). Amounts are in US dollars; dates are ISO strings.

export const HOUSEHOLD = {
  name: "The Hartley Household",
  members: ["Maya", "Tom", "June (9)", "Leo (6)"],
  month: "November 2026",
  currency: "USD",
};

export const CATEGORIES = [
  { id: "housing",    label: "Housing",    color: "#2e6f57", icon: "⌂" },
  { id: "groceries",  label: "Groceries",  color: "#7a9e3f", icon: "◉" },
  { id: "utilities",  label: "Utilities",  color: "#3f7d8c", icon: "≋" },
  { id: "transport",  label: "Transport",  color: "#8c6d3f", icon: "➤" },
  { id: "dining",     label: "Dining out", color: "#c96f3f", icon: "✦" },
  { id: "kids",       label: "Kids & school", color: "#b56576", icon: "✎" },
  { id: "health",     label: "Health",     color: "#6d8ea0", icon: "+" },
  { id: "fun",        label: "Fun & treats", color: "#d9a441", icon: "♪" },
  { id: "savings",    label: "Savings",    color: "#4a6fa5", icon: "⬢" },
  { id: "other",      label: "Everything else", color: "#8a8a8a", icon: "•" },
];

export const MONTHLY_BUDGETS = {
  housing: 1650,
  groceries: 720,
  utilities: 310,
  transport: 380,
  dining: 220,
  kids: 260,
  health: 180,
  fun: 150,
  savings: 600,
  other: 120,
};

export const INCOME = [
  { id: "inc-1", source: "Maya — teaching salary", amount: 3420, day: 1, note: "Paid on the 1st" },
  { id: "inc-2", source: "Tom — workshop pay", amount: 2980, day: 15, note: "Paid on the 15th" },
  { id: "inc-3", source: "Weekend market stall", amount: 240, day: 22, note: "Maya's jam & preserves" },
];

export const TRANSACTIONS = [
  { id: "t01", date: "2026-11-01", payee: "Maple Court Apartments", category: "housing", amount: 1650, note: "Monthly rent" },
  { id: "t02", date: "2026-11-01", payee: "GreenMart Superstore", category: "groceries", amount: 148.20, note: "Weekly shop — pantry restock" },
  { id: "t03", date: "2026-11-02", payee: "City Power & Light", category: "utilities", amount: 96.40, note: "October electricity" },
  { id: "t04", date: "2026-11-03", payee: "Bus pass — Tom", category: "transport", amount: 72.00, note: "Monthly commuter pass" },
  { id: "t05", date: "2026-11-04", payee: "GreenMart Superstore", category: "groceries", amount: 86.55, note: "Midweek top-up" },
  { id: "t06", date: "2026-11-05", payee: "Sunny Side Café", category: "dining", amount: 34.80, note: "Lunch with Maya's sister" },
  { id: "t07", date: "2026-11-06", payee: "Little Acorns Books", category: "kids", amount: 41.90, note: "June's reading list" },
  { id: "t08", date: "2026-11-07", payee: "Fuel — Shell Station", category: "transport", amount: 52.30, note: "Family car, full tank" },
  { id: "t09", date: "2026-11-08", payee: "GreenMart Superstore", category: "groceries", amount: 132.75, note: "Weekly shop" },
  { id: "t10", date: "2026-11-09", payee: "Water & Sewer", category: "utilities", amount: 58.10, note: "Quarterly water bill" },
  { id: "t11", date: "2026-11-10", payee: "Riverside Dentist", category: "health", amount: 85.00, note: "Leo's check-up" },
  { id: "t12", date: "2026-11-11", payee: "Pizza Night — Tony's", category: "dining", amount: 42.60, note: "Friday family pizza" },
  { id: "t13", date: "2026-11-12", payee: "School lunch fund", category: "kids", amount: 60.00, note: "June & Leo, two weeks" },
  { id: "t14", date: "2026-11-13", payee: "GreenMart Superstore", category: "groceries", amount: 118.40, note: "Weekly shop" },
  { id: "t15", date: "2026-11-14", payee: "Cinema — family matinee", category: "fun", amount: 38.50, note: "Saturday film + popcorn" },
  { id: "t16", date: "2026-11-15", payee: "Emergency fund", category: "savings", amount: 300.00, note: "Auto-transfer on payday" },
  { id: "t17", date: "2026-11-16", payee: "Internet — NorthNet", category: "utilities", amount: 64.99, note: "Monthly broadband" },
  { id: "t18", date: "2026-11-17", payee: "Pharmacy — GreenCross", category: "health", amount: 27.45, note: "Leo's allergy medicine" },
  { id: "t19", date: "2026-11-18", payee: "GreenMart Superstore", category: "groceries", amount: 104.90, note: "Weekly shop" },
  { id: "t20", date: "2026-11-19", payee: "Fuel — Shell Station", category: "transport", amount: 48.75, note: "Family car" },
  { id: "t21", date: "2026-11-20", payee: "Kids' football subs", category: "kids", amount: 45.00, note: "June's autumn term" },
  { id: "t22", date: "2026-11-21", payee: "Noodle House", category: "dining", amount: 56.20, note: "Takeaway after football" },
  { id: "t23", date: "2026-11-22", payee: "GreenMart Superstore", category: "groceries", amount: 127.60, note: "Weekly shop — Thanksgiving prep" },
  { id: "t24", date: "2026-11-23", payee: "Holiday fund", category: "savings", amount: 300.00, note: "Auto-transfer" },
  { id: "t25", date: "2026-11-24", payee: "Mobile — Tom", category: "utilities", amount: 42.00, note: "Monthly phone plan" },
  { id: "t26", date: "2026-11-25", payee: "Baking supplies", category: "groceries", amount: 23.85, note: "Maya's market-stall jam" },
  { id: "t27", date: "2026-11-26", payee: "Board games — Toy Chest", category: "fun", amount: 29.99, note: "Leo's birthday gift" },
];

export const BILLS = [
  { id: "b1", name: "Rent — Maple Court", amount: 1650, dueDay: 1, category: "housing", status: "paid" },
  { id: "b2", name: "Broadband — NorthNet", amount: 64.99, dueDay: 16, category: "utilities", status: "paid" },
  { id: "b3", name: "Mobile — Tom", amount: 42.00, dueDay: 24, category: "utilities", status: "paid" },
  { id: "b4", name: "Mobile — Maya", amount: 38.00, dueDay: 24, category: "utilities", status: "due" },
  { id: "b5", name: "Home insurance", amount: 86.00, dueDay: 28, category: "housing", status: "due" },
  { id: "b6", name: "Gym — family plan", amount: 54.00, dueDay: 30, category: "health", status: "due" },
];

export const GOALS = [
  { id: "g1", name: "Emergency fund", target: 6000, saved: 4350, note: "$300 a month, auto-transfer on the 15th" },
  { id: "g2", name: "Summer holiday — coast trip", target: 2400, saved: 1180, note: "$300 a month; booked for July" },
  { id: "g3", name: "New fridge", target: 950, saved: 620, note: "Old one is rattling; buy in January" },
  { id: "g4", name: "June's bike", target: 320, saved: 320, note: "Reached! Pick it up Saturday." },
];

export const TIPS = [
  { title: "Groceries are 12% under budget", body: "The weekly shop is averaging $118 against a $180 weekly allowance. Keep the list habit — it is saving about $85 a month." },
  { title: "Dining out is creeping up", body: "Three takeaways so far this month ($133.60). One home-cooked Friday would bring it back under the $220 line." },
  { title: "The 50 / 30 / 20 check", body: "Needs are at 58% of income this month, wants at 9%, savings at 9%. Shifting $150 from wants to savings would hit the 20% savings target." },
  { title: "A bill lands on the 28th", body: "Home insurance ($86) is due in two days. It is already set aside in the Housing budget — nothing to do." },
];

export const MONTHLY_TOTALS = [
  { month: "Jun", spent: 4180, income: 6640 },
  { month: "Jul", spent: 4420, income: 6640 },
  { month: "Aug", spent: 4710, income: 6890 },
  { month: "Sep", spent: 4290, income: 6640 },
  { month: "Oct", spent: 4560, income: 6640 },
  { month: "Nov", spent: 0, income: 6640 },
];
