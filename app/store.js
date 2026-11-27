// Hearth Ledger — the household's live state.
// The seed figures in data.js are the starting point. Anything the household
// changes (a new transaction, an edited budget, a goal contribution) is kept
// in localStorage under one key, so the site remembers it between visits and
// still works with no network at all.

import {
  BILLS, CATEGORIES, GOALS, INCOME, MONTHLY_BUDGETS, TRANSACTIONS,
} from "./data.js";

const STORAGE_KEY = "hearth-ledger-v1";

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function freshState() {
  return {
    transactions: clone(TRANSACTIONS),
    budgets: { ...MONTHLY_BUDGETS },
    goals: clone(GOALS),
    bills: clone(BILLS),
  };
}

function loadStored() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.transactions)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export const state = loadStored() ?? freshState();

export function save() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // A full or blocked store must never break the site; the in-memory
    // figures stay correct for this visit.
  }
}

export function resetAll() {
  const fresh = freshState();
  state.transactions = fresh.transactions;
  state.budgets = fresh.budgets;
  state.goals = fresh.goals;
  state.bills = fresh.bills;
  save();
}

export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[CATEGORIES.length - 1];
}

export function totalIncome() {
  return INCOME.reduce((sum, row) => sum + row.amount, 0);
}

export function totalSpent() {
  return state.transactions.reduce((sum, row) => sum + row.amount, 0);
}

export function spentByCategory(id) {
  return state.transactions
    .filter((row) => row.category === id)
    .reduce((sum, row) => sum + row.amount, 0);
}

export function budgetTotal() {
  return Object.values(state.budgets).reduce((sum, value) => sum + value, 0);
}

export function remaining() {
  return totalIncome() - totalSpent();
}

export function daysLeftInMonth() {
  // The household reviews on the 26th; November has 30 days.
  return 30 - 26;
}

export function addTransaction(entry) {
  const id = `u${Date.now().toString(36)}`;
  state.transactions.unshift({ id, ...entry });
  save();
  return id;
}

export function removeTransaction(id) {
  const index = state.transactions.findIndex((row) => row.id === id);
  if (index !== -1) {
    state.transactions.splice(index, 1);
    save();
    return true;
  }
  return false;
}

export function setBudget(categoryId, amount) {
  state.budgets[categoryId] = Math.max(0, Math.round(amount));
  save();
}

export function contributeToGoal(goalId, amount) {
  const goal = state.goals.find((g) => g.id === goalId);
  if (!goal || amount <= 0) return false;
  goal.saved = Math.min(goal.target, Math.round((goal.saved + amount) * 100) / 100);
  save();
  return true;
}

export function addGoal(name, target) {
  const id = `g${Date.now().toString(36)}`;
  state.goals.push({ id, name, target, saved: 0, note: "A new goal — first contribution still to come." });
  save();
  return id;
}

export function markBillPaid(billId) {
  const bill = state.bills.find((b) => b.id === billId);
  if (!bill) return false;
  bill.status = "paid";
  save();
  return true;
}

export function money(amount) {
  return `$${amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function moneyShort(amount) {
  return `$${Math.round(amount).toLocaleString("en-US")}`;
}

export function pct(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}

export function prettyDate(iso) {
  const [, month, day] = iso.split("-").map(Number);
  const names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${names[month - 1]} ${day}`;
}
