// RumahTeratur sample month: the Alvarez household, November 2026.
// Every category total below is the sum of its transactions, and the
// site computes all totals from this list at run time.
const HOUSEHOLD = {
  name: "The Alvarez household",
  month: "November 2026",
  income: [
    { source: "Maya — salary (teacher)", amount: 3400 },
    { source: "Leo — salary (warehouse lead)", amount: 2450 },
  ],
  savingsPlanned: 750,
};

const CATEGORIES = [
  { id: "housing", label: "Housing", budget: 1450, color: "#1f5c38" },
  { id: "groceries", label: "Groceries", budget: 650, color: "#2e7d4f" },
  { id: "utilities", label: "Utilities", budget: 240, color: "#5b8c5a" },
  { id: "transport", label: "Transport", budget: 300, color: "#7fae7a" },
  { id: "kids", label: "Kids & school", budget: 350, color: "#c77f1a" },
  { id: "dining", label: "Dining out", budget: 200, color: "#d9a441" },
  { id: "health", label: "Health", budget: 180, color: "#4a7a96" },
  { id: "home", label: "Home", budget: 180, color: "#8a6d4b" },
  { id: "entertainment", label: "Entertainment", budget: 120, color: "#9b7bb8" },
  { id: "clothing", label: "Clothing", budget: 100, color: "#b3402e" },
  { id: "subscriptions", label: "Subscriptions", budget: 70, color: "#6b7f8f" },
];

const SAMPLE_TRANSACTIONS = [
  { desc: "Rent — November", cat: "housing", amount: 1450, date: "2026-11-01" },
  { desc: "Electric bill", cat: "utilities", amount: 118, date: "2026-11-03" },
  { desc: "Weekly shop — Market St", cat: "groceries", amount: 148, date: "2026-11-07" },
  { desc: "School lunches — November", cat: "kids", amount: 120, date: "2026-11-05" },
  { desc: "Fuel — Shell", cat: "transport", amount: 96, date: "2026-11-06" },
  { desc: "Pizza night with the kids", cat: "dining", amount: 42, date: "2026-11-06" },
  { desc: "Weekly shop — Market St", cat: "groceries", amount: 162, date: "2026-11-14" },
  { desc: "Water bill", cat: "utilities", amount: 42, date: "2026-11-10" },
  { desc: "Cinema — family film", cat: "entertainment", amount: 36, date: "2026-11-08" },
  { desc: "Pharmacy — cold medicine", cat: "health", amount: 58, date: "2026-11-09" },
  { desc: "Internet — monthly", cat: "utilities", amount: 54, date: "2026-11-11" },
  { desc: "Metro passes x2", cat: "transport", amount: 84, date: "2026-11-12" },
  { desc: "School books", cat: "kids", amount: 86, date: "2026-11-13" },
  { desc: "Lunch out — Leo's birthday", cat: "dining", amount: 38, date: "2026-11-15" },
  { desc: "Winter coat — Maya", cat: "clothing", amount: 78, date: "2026-11-16" },
  { desc: "Weekly shop — Market St", cat: "groceries", amount: 139, date: "2026-11-21" },
  { desc: "Dentist check-up — Leo", cat: "health", amount: 87, date: "2026-11-17" },
  { desc: "Takeaway — Friday noodles", cat: "dining", amount: 54, date: "2026-11-20" },
  { desc: "Cleaning supplies", cat: "home", amount: 46, date: "2026-11-18" },
  { desc: "Sports club — kids", cat: "kids", amount: 114, date: "2026-11-19" },
  { desc: "Fuel — Shell", cat: "transport", amount: 88, date: "2026-11-22" },
  { desc: "Board game — family night", cat: "entertainment", amount: 58, date: "2026-11-22" },
  { desc: "Music streaming", cat: "subscriptions", amount: 11, date: "2026-11-02" },
  { desc: "Cloud storage", cat: "subscriptions", amount: 9, date: "2026-11-04" },
  { desc: "News subscription", cat: "subscriptions", amount: 14, date: "2026-11-05" },
  { desc: "Fitness app", cat: "subscriptions", amount: 29, date: "2026-11-07" },
  { desc: "Light bulbs + batteries", cat: "home", amount: 18, date: "2026-11-23" },
  { desc: "Cafe — Sunday brunch", cat: "dining", amount: 52, date: "2026-11-24" },
  { desc: "Weekly shop — Market St", cat: "groceries", amount: 163, date: "2026-11-28" },
  { desc: "Potted plant — hallway", cat: "home", amount: 28, date: "2026-11-25" },
  { desc: "Tap repair — plumber parts", cat: "home", amount: 50, date: "2026-11-26" },
];

const GOALS = [
  { name: "Emergency fund", saved: 4250, target: 6000, note: "$500 a month · full in early March 2027" },
  { name: "Summer holiday", saved: 920, target: 1800, note: "$250 a month · full in March 2027" },
  { name: "New bike for Leo", saved: 310, target: 420, note: "$55 a month · full in January 2027" },
];
