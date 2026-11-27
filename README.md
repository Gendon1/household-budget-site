[![Competition](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Gendon1/household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Gendon1/household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

# Hearth Ledger — a household budget that fits on the kitchen table

Hearth Ledger is a household budget site for one family — the Hartleys, two
adults and two kids, in November 2026. It answers the questions a household
actually asks about its money: how much is left this month, where did it go,
which bills are still due, and are we saving enough for the things we want?

## What it does

- **Dashboard** — the month at a glance: income, spent, left to spend, a
  daily allowance for the days that remain, a donut of where the money went,
  the bills coming up, and the next savings goal.
- **Transactions** — every entry for the month, filterable by category, with
  a form to add a new one and a way to remove a mistaken entry. Adding a
  transaction updates the dashboard, the budget bars and the reports at once.
- **Budgets** — a monthly limit for each of ten categories, editable in
  place, with a chart of how the plan is split.
- **Goals** — four savings goals (emergency fund, summer holiday, a new
  fridge, June's bike) with progress bars, a form to add money to a goal,
  and a form to start a new one.
- **Planner** — every bill due in November with a mark-paid button, the
  month's income by payday, a 50 / 30 / 20 check, and four tips written for
  this household's actual figures.
- **Reports** — spending by category, a six-month trend chart, and an
  income-vs-spending table for June through November.

Everything runs in the browser from static files under `app/` — no build
step, no network request, no account. Changes are kept in `localStorage` on
the household's own device, and a reset link in the footer restores the
November starting figures.

## Running it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

Open the address in desktop Chrome or on a phone; the layout collapses to a
single column under 760 px. The site is plain HTML, CSS and ES modules
(`app/index.html`, `app/style.css`, `app/main.js` plus `data.js`, `store.js`,
`views.js` and `charts.js`, one job each). The charts are hand-drawn SVG —
no chart library, so the first load is a handful of small files.

## Handing it in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to `/output` and writes `/output/dossier.json` with the vendored
`vendor/makefun-frontend.ts` library. Outside the grader,
`MAKEFUN_OUTPUT_DIR` stands in for `/output`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots are in `screenshots/` (see `shots.json` for which view each one
shows): the dashboard on desktop, the transactions page on desktop, the
planner on desktop, and the dashboard at phone size.

## License

MIT — see `LICENSE`.
