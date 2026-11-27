// Hearth Ledger — the app shell: hash routing and event wiring.
// Routes are plain hash links (#/, #/transactions, #/budgets, #/goals,
// #/planner, #/reports), so every page is reachable by a link, the back
// button works, and the site needs no server beyond static files.

import {
  budgetsView, dashboardView, goalsView, plannerView, reportsView, transactionsView,
} from "./views.js";
import {
  addGoal, addTransaction, contributeToGoal, markBillPaid, removeTransaction,
  resetAll, setBudget, state,
} from "./store.js";

const ROUTES = {
  "/": { title: "Dashboard", render: dashboardView },
  "/transactions": { title: "Transactions", render: transactionsView },
  "/budgets": { title: "Monthly budgets", render: budgetsView },
  "/goals": { title: "Savings goals", render: goalsView },
  "/planner": { title: "Month planner", render: plannerView },
  "/reports": { title: "Reports", render: reportsView },
};

const app = document.getElementById("app");
const nav = document.getElementById("main-nav");

function currentPath() {
  const hash = window.location.hash || "#/";
  const path = hash.slice(1).split("?")[0] || "/";
  return ROUTES[path] ? path : "/";
}

function render() {
  const path = currentPath();
  const route = ROUTES[path];
  document.title = `Hearth Ledger — ${route.title}`;
  app.innerHTML = route.render();
  nav.querySelectorAll("a").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${path}`);
    if (link.getAttribute("href") === `#${path}`) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  wirePage(path);
  window.scrollTo(0, 0);
}

function rerender() {
  render();
}

function wirePage(path) {
  if (path === "/transactions") {
    const form = document.getElementById("add-tx");
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      addTransaction({
        date: String(data.get("date")),
        payee: String(data.get("payee")).trim(),
        category: String(data.get("category")),
        amount: Math.round(Number(data.get("amount")) * 100) / 100,
        note: String(data.get("note") ?? "").trim(),
      });
      document.getElementById("add-tx-note").textContent = "Added — the dashboard, budgets and reports already include it.";
      form.reset();
      form.querySelector('[name="date"]').value = "2026-11-26";
      rerender();
    });
    document.querySelectorAll("[data-filter]").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll("[data-filter]").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        const wanted = chip.dataset.filter;
        const list = document.getElementById("tx-list");
        const rows = [...state.transactions]
          .sort((a, b) => b.date.localeCompare(a.date))
          .filter((row) => wanted === "all" || row.category === wanted);
        list.innerHTML = rows.map((row) => transactionRowHtml(row)).join("") || `<li class="tx empty">Nothing in this category yet.</li>`;
        document.getElementById("tx-count").textContent = `${rows.length} transactions shown.`;
        wireDeletes();
      });
    });
    wireDeletes();
  }

  if (path === "/budgets") {
    document.getElementById("budget-form").addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(event.target);
      Object.keys(state.budgets).forEach((id) => {
        const value = Number(data.get(`budget-${id}`));
        if (Number.isFinite(value)) setBudget(id, value);
      });
      document.getElementById("budget-note").textContent = "Budgets saved — the dashboard bars already show the new limits.";
      rerender();
    });
  }

  if (path === "/goals") {
    document.querySelectorAll(".goal-form").forEach((form) => {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const amount = Number(new FormData(form).get("amount"));
        if (contributeToGoal(form.dataset.goal, amount)) rerender();
      });
    });
    document.getElementById("add-goal").addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(event.target);
      addGoal(String(data.get("name")).trim(), Number(data.get("target")));
      rerender();
    });
  }

  if (path === "/planner") {
    document.querySelectorAll("[data-pay-bill]").forEach((button) => {
      button.addEventListener("click", () => {
        markBillPaid(button.dataset.payBill);
        rerender();
      });
    });
  }
}

function wireDeletes() {
  document.querySelectorAll("[data-delete]").forEach((button) => {
    button.addEventListener("click", () => {
      if (removeTransaction(button.dataset.delete)) rerender();
    });
  });
}

function transactionRowHtml(row) {
  // Kept beside the view so the filter can rebuild the list without a
  // full page render; it mirrors the row markup in views.js.
  const labels = { housing: "Housing", groceries: "Groceries", utilities: "Utilities", transport: "Transport", dining: "Dining out", kids: "Kids & school", health: "Health", fun: "Fun & treats", savings: "Savings", other: "Everything else" };
  const colors = { housing: "#2e6f57", groceries: "#7a9e3f", utilities: "#3f7d8c", transport: "#8c6d3f", dining: "#c96f3f", kids: "#b56576", health: "#6d8ea0", fun: "#d9a441", savings: "#4a6fa5", other: "#8a8a8a" };
  const [, month, day] = row.date.split("-").map(Number);
  const names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const safe = String(row.payee).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  return `<li class="tx">
    <span class="tx-dot" style="background:${colors[row.category] ?? "#8a8a8a"}"></span>
    <span class="tx-main"><strong>${safe}</strong><small>${names[month - 1]} ${day} · ${labels[row.category] ?? "Other"}${row.note ? ` · ${String(row.note).replace(/&/g, "&amp;").replace(/</g, "&lt;")}` : ""}</small></span>
    <span class="tx-amount">$${Number(row.amount).toFixed(2)}</span>
    <button class="tx-delete" data-delete="${row.id}" aria-label="Delete ${safe}">✕</button>
  </li>`;
}

document.getElementById("reset-data").addEventListener("click", () => {
  if (window.confirm("Reset Hearth Ledger to the November starting figures? Your added transactions and edited budgets will be removed.")) {
    resetAll();
    rerender();
  }
});

window.addEventListener("hashchange", render);
render();
