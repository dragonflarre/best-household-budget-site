// RumahTeratur application: state, hash routing and rendering.
// All totals are computed from the transaction list, so adding or
// deleting an expense updates the dashboard, the bars and the donut.
const STORE_TX = "rumahteratur-tx-v1";
const STORE_BUDGETS = "rumahteratur-budgets-v1";

let transactions = loadTransactions();
let budgets = loadBudgets();
let filterCat = "all";

function loadTransactions() {
  try {
    const raw = localStorage.getItem(STORE_TX);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) return parsed;
    }
  } catch (e) { /* fall through to sample data */ }
  return SAMPLE_TRANSACTIONS.slice();
}

function loadBudgets() {
  const out = {};
  CATEGORIES.forEach((c) => { out[c.id] = c.budget; });
  try {
    const raw = localStorage.getItem(STORE_BUDGETS);
    if (raw) {
      const parsed = JSON.parse(raw);
      CATEGORIES.forEach((c) => { if (typeof parsed[c.id] === "number" && parsed[c.id] > 0) out[c.id] = parsed[c.id]; });
    }
  } catch (e) { /* keep defaults */ }
  return out;
}

function saveAll() {
  try {
    localStorage.setItem(STORE_TX, JSON.stringify(transactions));
    localStorage.setItem(STORE_BUDGETS, JSON.stringify(budgets));
  } catch (e) { /* private mode: the site still works for the session */ }
}

function totalIncome() {
  return HOUSEHOLD.income.reduce((s, i) => s + i.amount, 0);
}

function spendingByCategory() {
  return CATEGORIES.map((c) => {
    const spent = transactions.filter((t) => t.cat === c.id).reduce((s, t) => s + t.amount, 0);
    return { id: c.id, label: c.label, color: c.color, budget: budgets[c.id], spent: spent };
  }).sort((a, b) => b.spent - a.spent);
}

function totalSpent() {
  return transactions.reduce((s, t) => s + t.amount, 0);
}

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function txRow(t, idx, showDelete) {
  const cat = CATEGORIES.find((c) => c.id === t.cat);
  return "<li><span class=\"date\">" + shortDate(t.date) + "</span>" +
    "<span class=\"desc\">" + esc(t.desc) + " <span class=\"cat\">" + (cat ? cat.label : t.cat) + "</span></span>" +
    "<span class=\"amt\">" + money2(t.amount) + "</span>" +
    (showDelete ? "<button class=\"del\" data-del=\"" + idx + "\" aria-label=\"Delete " + esc(t.desc) + "\">×</button>" : "") +
    "</li>";
}

function renderDashboard() {
  const income = totalIncome();
  const spent = totalSpent();
  const saved = HOUSEHOLD.savingsPlanned;
  const left = income - spent - saved;
  const spending = spendingByCategory();
  const budgetTotal = CATEGORIES.reduce((s, c) => s + budgets[c.id], 0);
  document.getElementById("summary-cards").innerHTML =
    "<div class=\"stat good\"><p>Income</p><strong>" + money(income) + "</strong><span>Maya $3,400 + Leo $2,450</span></div>" +
    "<div class=\"stat\"><p>Spent</p><strong>" + money(spent) + "</strong><span>" + pct(spent, budgetTotal) + "% of the $" + budgetTotal.toLocaleString() + " budget</span></div>" +
    "<div class=\"stat good\"><p>Saved</p><strong>" + money(saved) + "</strong><span>" + pct(saved, income) + "% of income, moved on payday</span></div>" +
    "<div class=\"stat good\"><p>Left to allocate</p><strong>" + money(left) + "</strong><span>Plan: $500 more to savings</span></div>";
  document.getElementById("donut").style.cssText = donutStyle(spending);
  document.getElementById("donut-legend").innerHTML = donutLegend(spending);
  document.getElementById("budget-bars").innerHTML = budgetBarsHtml(spending);
  document.getElementById("budget-spent").textContent = money(spent);
  const latest = transactions.slice().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
  document.getElementById("latest-tx").innerHTML = latest.map((t) => txRow(t, -1, false)).join("");
}

function renderExpenses() {
  const sel = document.getElementById("f-cat");
  if (!sel.options.length) {
    sel.innerHTML = CATEGORIES.map((c) => "<option value=\"" + c.id + "\">" + c.label + "</option>").join("");
  }
  const chips = [{ id: "all", label: "All categories" }].concat(CATEGORIES);
  document.getElementById("filter-chips").innerHTML = chips.map((c) =>
    "<button class=\"chip" + (filterCat === c.id ? " on" : "") + "\" data-filter=\"" + c.id + "\">" + c.label + "</button>").join("");
  const list = transactions
    .map((t, i) => ({ t: t, i: i }))
    .filter((x) => filterCat === "all" || x.t.cat === filterCat)
    .sort((a, b) => b.t.date.localeCompare(a.t.date));
  document.getElementById("tx-count").textContent = list.length + " shown · " + money(list.reduce((s, x) => s + x.t.amount, 0));
  document.getElementById("all-tx").innerHTML = list.map((x) => txRow(x.t, x.i, true)).join("") || "<li>No expenses in this category yet.</li>";
}

function renderPlanner() {
  const income = totalIncome();
  const byCat = {};
  spendingByCategory().forEach((c) => { byCat[c.id] = c.spent; });
  // Needs: housing, utilities, groceries, transport, health, plus the
  // school part of kids & school (lunches + books, $223 of the $320).
  const needs = byCat.housing + byCat.utilities + byCat.groceries + byCat.transport + byCat.health + Math.round(byCat.kids * 223 / 320);
  const wants = totalSpent() - needs;
  const saved = HOUSEHOLD.savingsPlanned;
  const left = income - needs - wants - saved;
  document.getElementById("rule-cards").innerHTML =
    "<div class=\"stat\"><p>Needs · target 50%</p><strong>" + pct(needs, income) + "%</strong><span>" + money(needs) + " of " + money(income) + "</span></div>" +
    "<div class=\"stat good\"><p>Wants · target 30%</p><strong>" + pct(wants, income) + "%</strong><span>" + money(wants) + " — well under target</span></div>" +
    "<div class=\"stat\"><p>Savings · target 20%</p><strong>" + pct(saved, income) + "%</strong><span>" + money(saved) + " so far this month</span></div>" +
    "<div class=\"stat good\"><p>Still to allocate</p><strong>" + money(left) + "</strong><span>Moving $500 more hits 21% saved</span></div>";
  document.getElementById("budget-editor").innerHTML = CATEGORIES.map((c) =>
    "<div class=\"budget-edit-row\"><label for=\"bud-" + c.id + "\">" + c.label + " (spent " + money(transactions.filter((t) => t.cat === c.id).reduce((s, t) => s + t.amount, 0)) + ")</label>" +
    "<input id=\"bud-" + c.id + "\" type=\"number\" min=\"0\" step=\"1\" value=\"" + budgets[c.id] + "\" data-budget=\"" + c.id + "\"></div>").join("");
}

function renderGoals() {
  document.getElementById("goals-list").innerHTML = GOALS.map((g) => {
    const p = pct(g.saved, g.target);
    return "<div class=\"goal\"><h2>" + g.name + "</h2><p class=\"big\">" + money(g.saved) + " <span class=\"pct\">of " + money(g.target) + "</span></p>" +
      "<div class=\"bar-track\"><div class=\"bar-fill\" style=\"width:" + p + "%\"></div></div>" +
      "<p class=\"pct\">" + p + "% · " + g.note + "</p></div>";
  }).join("");
}

function route() {
  const hash = (location.hash || "#/dashboard").replace("#/", "");
  const view = ["dashboard", "expenses", "planner", "goals", "guide"].includes(hash) ? hash : "dashboard";
  document.querySelectorAll(".view").forEach((v) => { v.hidden = v.id !== "view-" + view; });
  document.querySelectorAll("[data-nav]").forEach((a) => { a.classList.toggle("active", a.dataset.nav === view); });
  if (view === "dashboard") renderDashboard();
  if (view === "expenses") renderExpenses();
  if (view === "planner") renderPlanner();
  if (view === "goals") renderGoals();
  window.scrollTo(0, 0);
}

document.addEventListener("click", (e) => {
  const del = e.target.closest("[data-del]");
  if (del) {
    const idx = Number(del.dataset.del);
    const removed = transactions[idx];
    transactions.splice(idx, 1);
    saveAll();
    renderExpenses();
    const msg = document.getElementById("form-msg");
    if (msg) msg.textContent = "Removed “" + removed.desc + "” (" + money2(removed.amount) + "). Totals updated.";
    return;
  }
  const chip = e.target.closest("[data-filter]");
  if (chip) {
    filterCat = chip.dataset.filter;
    renderExpenses();
  }
});

document.addEventListener("change", (e) => {
  const inp = e.target.closest("[data-budget]");
  if (inp) {
    const v = Number(inp.value);
    if (v > 0) {
      budgets[inp.dataset.budget] = v;
      saveAll();
    }
  }
});

document.getElementById("add-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const desc = document.getElementById("f-desc").value.trim();
  const cat = document.getElementById("f-cat").value;
  const amount = Number(document.getElementById("f-amount").value);
  const date = document.getElementById("f-date").value;
  const msg = document.getElementById("form-msg");
  if (!desc || !amount || amount <= 0 || !date) {
    msg.textContent = "Please fill in a description, a positive amount and a date.";
    return;
  }
  transactions.push({ desc: desc, cat: cat, amount: amount, date: date });
  saveAll();
  e.target.reset();
  document.getElementById("f-date").value = "2026-11-28";
  msg.textContent = "Added “" + desc + "” — " + money2(amount) + ". New total spent: " + money(totalSpent()) + ".";
  renderExpenses();
});

window.addEventListener("hashchange", route);
route();
