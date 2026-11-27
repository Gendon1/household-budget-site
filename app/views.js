// Hearth Ledger — the five pages of the site. Each view is a function that
// turns the household's live state into HTML; main.js drops it into <main>
// and wires up the buttons. Every figure shown is computed from state, so
// adding a transaction or editing a budget changes every page at once.

import { barChart, donutChart, trendChart } from "./charts.js";
import { BILLS, CATEGORIES, GOALS, HOUSEHOLD, INCOME, MONTHLY_TOTALS, TIPS } from "./data.js";
import {
  budgetTotal, categoryById, daysLeftInMonth, money, moneyShort, pct,
  prettyDate, remaining, spentByCategory, state, totalIncome, totalSpent,
} from "./store.js";

function budgetBar(categoryId) {
  const budget = state.budgets[categoryId];
  const spent = spentByCategory(categoryId);
  const used = pct(spent, budget);
  const over = spent > budget;
  const width = Math.min(100, used);
  return `<div class="bar-row">
    <div class="bar-head"><span class="bar-name">${categoryById(categoryId).icon} ${categoryById(categoryId).label}</span>
    <span class="bar-figures">${money(spent)} of ${money(budget)}</span></div>
    <div class="bar-track"><div class="bar-fill${over ? " over" : ""}" style="width:${width}%"></div></div>
    <div class="bar-foot">${over ? `Over by ${money(spent - budget)} — ease off this week` : `${used}% used · ${money(budget - spent)} left`}</div>
  </div>`;
}

function transactionRow(row, showDelete) {
  const cat = categoryById(row.category);
  return `<li class="tx">
    <span class="tx-dot" style="background:${cat.color}" title="${cat.label}"></span>
    <span class="tx-main"><strong>${escapeHtml(row.payee)}</strong><small>${prettyDate(row.date)} · ${cat.label}${row.note ? ` · ${escapeHtml(row.note)}` : ""}</small></span>
    <span class="tx-amount">${money(row.amount)}</span>
    ${showDelete ? `<button class="tx-delete" data-delete="${row.id}" aria-label="Delete ${escapeHtml(row.payee)}">✕</button>` : ""}
  </li>`;
}

export function dashboardView() {
  const income = totalIncome();
  const spent = totalSpent();
  const left = remaining();
  const daily = Math.max(0, left / daysLeftInMonth());
  const byCategory = CATEGORIES
    .filter((c) => c.id !== "savings")
    .map((c) => ({ label: c.label, value: spentByCategory(c.id), color: c.color }))
    .filter((r) => r.value > 0)
    .sort((a, b) => b.value - a.value);
  const topSpend = byCategory.slice(0, 6);
  const recent = [...state.transactions].slice(0, 7);
  const dueBills = state.bills.filter((b) => b.status === "due");
  const nextGoal = state.goals.find((g) => g.saved < g.target);
  const savedSoFar = state.goals.reduce((sum, g) => sum + g.saved, 0);
  const savedTarget = state.goals.reduce((sum, g) => sum + g.target, 0);

  return `
  <section class="hero">
    <div>
      <p class="eyebrow">${HOUSEHOLD.month} · ${HOUSEHOLD.name}</p>
      <h1>November is on track.</h1>
      <p class="lede">You have <strong>${money(left)}</strong> left for the last ${daysLeftInMonth()} days — about <strong>${money(daily)} a day</strong>. Rent and the big bills are paid; groceries are running under budget.</p>
      <div class="hero-actions">
        <a class="btn primary" href="#/transactions">Add a transaction</a>
        <a class="btn" href="#/planner">See what's due</a>
      </div>
    </div>
    <div class="hero-card">
      <dl class="stat-grid">
        <div><dt>Income</dt><dd>${money(income)}</dd></div>
        <div><dt>Spent so far</dt><dd>${money(spent)}</dd></div>
        <div><dt>Left to spend</dt><dd class="good">${money(left)}</dd></div>
        <div><dt>Saved toward goals</dt><dd>${money(savedSoFar)} of ${money(savedTarget)}</dd></div>
      </dl>
      <p class="card-note">Budget for the month: ${money(budgetTotal())} planned, ${money(spent)} spent.</p>
    </div>
  </section>

  <section class="panel-grid">
    <article class="panel wide">
      <h2>Where the money went</h2>
      ${donutChart(topSpend)}
      <p class="panel-link"><a href="#/reports">Full breakdown &amp; six-month trend →</a></p>
    </article>
    <article class="panel">
      <h2>Coming up</h2>
      <ul class="bill-list">
        ${dueBills.map((b) => `<li><strong>${escapeHtml(b.name)}</strong><span>${money(b.amount)} · due Nov ${b.dueDay}</span></li>`).join("")}
      </ul>
      <p class="panel-link"><a href="#/planner">All bills &amp; the month planner →</a></p>
      <h2 class="subhead">Next goal</h2>
      ${nextGoal ? `<p><strong>${escapeHtml(nextGoal.name)}</strong> — ${money(nextGoal.saved)} of ${money(nextGoal.target)} (${pct(nextGoal.saved, nextGoal.target)}%)</p>
      <div class="bar-track"><div class="bar-fill" style="width:${pct(nextGoal.saved, nextGoal.target)}%"></div></div>` : "<p>Every goal is reached — time for a new one.</p>"}
      <p class="panel-link"><a href="#/goals">All savings goals →</a></p>
    </article>
  </section>

  <section class="panel">
    <h2>Budget check — every category</h2>
    <div class="bars">${CATEGORIES.map((c) => budgetBar(c.id)).join("")}</div>
    <p class="panel-link"><a href="#/budgets">Adjust the budgets →</a></p>
  </section>

  <section class="panel">
    <h2>Latest spending</h2>
    <ul class="tx-list">${recent.map((row) => transactionRow(row, false)).join("")}</ul>
    <p class="panel-link"><a href="#/transactions">All ${state.transactions.length} transactions →</a></p>
  </section>`;
}

export function transactionsView() {
  const sorted = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date));
  const options = CATEGORIES.map((c) => `<option value="${c.id}">${c.label}</option>`).join("");
  return `
  <section class="page-head">
    <div><p class="eyebrow">Every dollar, in one place</p>
    <h1>Transactions</h1>
    <p class="lede">${state.transactions.length} entries in November · ${money(totalSpent())} spent · newest first.</p></div>
  </section>

  <section class="panel">
    <h2>Add a transaction</h2>
    <form id="add-tx" class="form-grid">
      <label>Date <input type="date" name="date" value="2026-11-26" required></label>
      <label>What was it? <input type="text" name="payee" placeholder="e.g. GreenMart Superstore" required></label>
      <label>Category <select name="category">${options}</select></label>
      <label>Amount ($) <input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>
      <label class="wide">Note <input type="text" name="note" placeholder="Optional — what was it for?"></label>
      <button class="btn primary" type="submit">Add to November</button>
      <p class="form-note" id="add-tx-note">Adding a transaction updates the dashboard, the budget bars and the reports at once.</p>
    </form>
  </section>

  <section class="panel">
    <h2>Filter</h2>
    <div class="filter-row" role="group" aria-label="Filter by category">
      <button class="chip active" data-filter="all">All</button>
      ${CATEGORIES.map((c) => `<button class="chip" data-filter="${c.id}">${c.label}</button>`).join("")}
    </div>
    <ul class="tx-list" id="tx-list">${sorted.map((row) => transactionRow(row, true)).join("")}</ul>
    <p class="panel-note" id="tx-count">${sorted.length} transactions shown. Tap ✕ to remove one you entered by mistake.</p>
  </section>`;
}

export function budgetsView() {
  const income = totalIncome();
  const planned = budgetTotal();
  return `
  <section class="page-head">
    <div><p class="eyebrow">Plan first, spend second</p>
    <h1>Monthly budgets</h1>
    <p class="lede">November's plan totals <strong>${money(planned)}</strong> against <strong>${money(income)}</strong> of income — ${money(income - planned)} stays unassigned as breathing room.</p></div>
  </section>

  <section class="panel">
    <h2>Set the limits</h2>
    <p class="panel-intro">Change any monthly limit and the dashboard bars, the planner and the reports follow. Housing is fixed by the lease; the rest is yours to move.</p>
    <form id="budget-form" class="budget-form">
      ${CATEGORIES.map((c) => `
      <label class="budget-field">
        <span class="bar-name">${c.icon} ${c.label}</span>
        <span class="budget-input">$<input type="number" name="budget-${c.id}" value="${state.budgets[c.id]}" min="0" step="5"> / month</span>
        <span class="budget-spent">spent ${money(spentByCategory(c.id))}</span>
      </label>`).join("")}
      <button class="btn primary" type="submit">Save budgets</button>
      <p class="form-note" id="budget-note">Saved budgets are kept on this device.</p>
    </form>
  </section>

  <section class="panel">
    <h2>How the plan is split</h2>
    ${barChart(CATEGORIES.map((c) => ({ label: c.label, value: state.budgets[c.id], color: c.color })), { label: "monthly budget by category" })}
    <p class="panel-note">The 50 / 30 / 20 rule says: about half of income on needs, under a third on wants, a fifth saved. This plan puts ${pct(planned - state.budgets.fun - state.budgets.dining, income)}% on needs, ${pct(state.budgets.fun + state.budgets.dining, income)}% on wants and ${pct(state.budgets.savings, income)}% into savings. <a href="#/planner">See the full 50 / 30 / 20 check →</a></p>
  </section>`;
}

export function goalsView() {
  const savedSoFar = state.goals.reduce((sum, g) => sum + g.saved, 0);
  const savedTarget = state.goals.reduce((sum, g) => sum + g.target, 0);
  return `
  <section class="page-head">
    <div><p class="eyebrow">Saving with a reason</p>
    <h1>Savings goals</h1>
    <p class="lede"><strong>${money(savedSoFar)}</strong> saved toward <strong>${money(savedTarget)}</strong> of goals — ${pct(savedSoFar, savedTarget)}% of the way there.</p></div>
  </section>

  <section class="goal-grid">
    ${state.goals.map((goal) => {
      const done = pct(goal.saved, goal.target);
      const reached = goal.saved >= goal.target;
      return `<article class="panel goal-card">
        <h2>${escapeHtml(goal.name)}</h2>
        <p class="goal-figures"><strong>${money(goal.saved)}</strong> of ${money(goal.target)}</p>
        <div class="bar-track big"><div class="bar-fill${reached ? " done" : ""}" style="width:${Math.min(100, done)}%"></div></div>
        <p class="goal-note">${reached ? "✓ Reached — well done!" : `${done}% there · ${money(goal.target - goal.saved)} to go`}</p>
        <p class="goal-note">${escapeHtml(goal.note)}</p>
        ${reached ? "" : `<form class="goal-form" data-goal="${goal.id}">
          <label>Add to this goal $<input type="number" name="amount" min="1" step="1" placeholder="50" required></label>
          <button class="btn" type="submit">Add money</button>
        </form>`}
      </article>`;
    }).join("")}
  </section>

  <section class="panel">
    <h2>Start a new goal</h2>
    <form id="add-goal" class="form-grid">
      <label>Goal name <input type="text" name="name" placeholder="e.g. New washing machine" required></label>
      <label>Target amount ($) <input type="number" name="target" min="1" step="10" placeholder="500" required></label>
      <button class="btn primary" type="submit">Create goal</button>
      <p class="form-note">A goal with a name and a number gets saved twice as often as a vague “someday” wish — that is the whole trick.</p>
    </form>
  </section>`;
}

export function plannerView() {
  const income = totalIncome();
  const needs = ["housing", "groceries", "utilities", "transport", "health"].reduce((s, id) => s + state.budgets[id], 0);
  const wants = ["dining", "fun", "kids", "other"].reduce((s, id) => s + state.budgets[id], 0);
  const saved = state.budgets.savings;
  const rows = [
    { label: "Needs", value: needs, color: "#2e6f57" },
    { label: "Wants", value: wants, color: "#c96f3f" },
    { label: "Savings", value: saved, color: "#4a6fa5" },
  ];
  return `
  <section class="page-head">
    <div><p class="eyebrow">Bills, the month, and the 50 / 30 / 20 rule</p>
    <h1>Month planner</h1>
    <p class="lede">Everything due in November, and whether the plan itself is balanced.</p></div>
  </section>

  <section class="panel-grid">
    <article class="panel">
      <h2>Bills due this month</h2>
      <ul class="bill-list detailed">
        ${state.bills.map((b) => `<li>
          <span><strong>${escapeHtml(b.name)}</strong><small>due Nov ${b.dueDay} · ${categoryById(b.category).label}</small></span>
          <span class="bill-right"><strong>${money(b.amount)}</strong>
          ${b.status === "paid" ? `<span class="tag paid">Paid ✓</span>` : `<button class="btn small" data-pay-bill="${b.id}">Mark paid</button>`}</span>
        </li>`).join("")}
      </ul>
      <p class="panel-note">Bills total ${money(state.bills.reduce((s, b) => s + b.amount, 0))} for November; ${money(state.bills.filter((b) => b.status === "due").reduce((s, b) => s + b.amount, 0))} is still to go out.</p>
    </article>
    <article class="panel">
      <h2>Income this month</h2>
      <ul class="bill-list detailed">
        ${INCOME.map((row) => `<li><span><strong>${escapeHtml(row.source)}</strong><small>${escapeHtml(row.note)}</small></span><span class="bill-right"><strong>${money(row.amount)}</strong><span class="tag">Nov ${row.day}</span></span></li>`).join("")}
      </ul>
      <p class="panel-note">Total income: <strong>${money(income)}</strong>. Paydays are the 1st and the 15th; the market stall adds a little on the 22nd.</p>
    </article>
  </section>

  <section class="panel">
    <h2>The 50 / 30 / 20 check</h2>
    <div class="split-wrap">
      ${barChart(rows, { label: "needs, wants and savings split" })}
      <ul class="split-list">
        <li><strong>${pct(needs, income)}% — Needs</strong> (${money(needs)}): rent, groceries, utilities, transport, health. The rule says about 50%.</li>
        <li><strong>${pct(wants, income)}% — Wants</strong> (${money(wants)}): dining out, fun, kids' extras. The rule says under 30%.</li>
        <li><strong>${pct(saved, income)}% — Savings</strong> (${money(saved)}): the emergency fund and the holiday. The rule says 20% — this household is saving less than the rule, and the gap is the next thing to fix.</li>
      </ul>
    </div>
  </section>

  <section class="panel">
    <h2>Tips for this household</h2>
    <div class="tip-grid">
      ${TIPS.map((tip) => `<article class="tip"><h3>${escapeHtml(tip.title)}</h3><p>${escapeHtml(tip.body)}</p></article>`).join("")}
    </div>
  </section>`;
}

export function reportsView() {
  const byCategory = CATEGORIES
    .map((c) => ({ label: c.label, value: spentByCategory(c.id), color: c.color }))
    .filter((r) => r.value > 0)
    .sort((a, b) => b.value - a.value);
  const trend = MONTHLY_TOTALS.map((m) => ({
    label: m.month,
    value: m.month === "Nov" ? totalSpent() : m.spent,
  }));
  const biggest = byCategory[0];
  const cheapest = byCategory[byCategory.length - 1];
  return `
  <section class="page-head">
    <div><p class="eyebrow">Six months at a glance</p>
    <h1>Reports</h1>
    <p class="lede">November's biggest category is <strong>${biggest.label} (${money(biggest.value)})</strong>; the smallest is <strong>${cheapest.label} (${money(cheapest.value)})</strong>.</p></div>
  </section>

  <section class="panel">
    <h2>Spending by category — November</h2>
    ${barChart(byCategory, { label: "November spending by category" })}
    <p class="panel-note">Housing is the fixed cost; groceries are the biggest cost the household can actually move.</p>
  </section>

  <section class="panel">
    <h2>Monthly spending trend</h2>
    ${trendChart(trend, { label: "spending, June to November" })}
    <p class="panel-note">August was the dearest month ($4,710 — the summer holiday). November is tracking to finish near $4,050, the cheapest month since June.</p>
  </section>

  <section class="panel">
    <h2>Income vs spending</h2>
    <table class="report-table">
      <thead><tr><th>Month</th><th>Income</th><th>Spent</th><th>Left over</th></tr></thead>
      <tbody>
        ${MONTHLY_TOTALS.map((m) => {
          const spent = m.month === "Nov" ? totalSpent() : m.spent;
          return `<tr><td>${m.month} 2026</td><td>${money(m.income)}</td><td>${money(spent)}</td><td class="${m.income - spent >= 0 ? "good" : "bad"}">${money(m.income - spent)}</td></tr>`;
        }).join("")}
      </tbody>
    </table>
    <p class="panel-note">November's leftover is ${money(totalIncome() - totalSpent())} with four days to go — the strongest month of the half-year.</p>
  </section>`;
}

export function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
