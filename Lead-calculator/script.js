const revenueInput = document.querySelector("#revenue");
const orderValueInput = document.querySelector("#order-value");
const leadRateInput = document.querySelector("#lead-rate");
const prospectRateInput = document.querySelector("#prospect-rate");
const currencyInput = document.querySelector("#currency");
const campaignStartInput = document.querySelector("#campaign-start");
const campaignEndInput = document.querySelector("#campaign-end");

const outputs = {
  prospects: document.querySelector("#prospects-value"),
  leads: document.querySelector("#leads-value"),
  customers: document.querySelector("#customers-value"),
  leadRate: document.querySelector("#lead-rate-value"),
  prospectRate: document.querySelector("#prospect-rate-value"),
  leadsPercent: document.querySelector("#leads-percent"),
  customersPercent: document.querySelector("#customers-percent")
};

const progresses = {
  prospects: document.querySelector("#prospects-progress"),
  leads: document.querySelector("#leads-progress"),
  customers: document.querySelector("#customers-progress")
};

const chart = document.querySelector("#chart");
const barRows = document.querySelector("#bar-rows");
const gridLines = document.querySelector("#grid-lines");
const axis = document.querySelector("#chart-axis");
const tooltip = document.querySelector("#chart-tooltip");

const numberFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const MS_PER_DAY = 86400000;
const DAYS_PER_MONTH = 30.4368;
const TICK_COUNT = 6;

function readPositiveNumber(input, fallback = 0) {
  const value = Number(input.value);
  return Number.isFinite(value) && value > 0 ? value : fallback;
}

function parseDate(value, fallbackValue) {
  const [year, month, day] = (value || "").split("-").map(Number);
  const date = new Date(year, month - 1, day);
  if (!Number.isNaN(date.getTime())) return date;

  const [fallbackYear, fallbackMonth, fallbackDay] = fallbackValue.split("-").map(Number);
  return new Date(fallbackYear, fallbackMonth - 1, fallbackDay);
}

function computeMonthsCount(start, end) {
  const days = Math.max(1, Math.round((end - start) / MS_PER_DAY));
  return Math.max(1, Math.round(days / DAYS_PER_MONTH));
}

// Finds the "nicest" round step (1, 2, 5 or 10 times a power of ten) closest
// to the raw per-tick increment, matching how the reference chart's axis reads.
function niceStep(rawStep) {
  const magnitude = 10 ** Math.floor(Math.log10(Math.max(rawStep, 1)));
  const normalized = rawStep / magnitude;
  const candidates = [1, 2, 5, 10];
  const closest = candidates.reduce((best, candidate) =>
    Math.abs(normalized - candidate) < Math.abs(normalized - best) ? candidate : best
  );
  return closest * magnitude;
}

function updateCurrency() {
  const symbols = { USD: "$", EUR: "€", GBP: "£", BGN: "лв" };
  document.querySelectorAll(".currency-symbol").forEach((element) => {
    element.textContent = symbols[currencyInput.value];
  });
}

function renderAxis(step) {
  gridLines.replaceChildren(
    ...Array.from({ length: TICK_COUNT }, () => document.createElement("i"))
  );
  axis.replaceChildren(
    ...Array.from({ length: TICK_COUNT + 1 }, (_, index) => {
      const label = document.createElement("span");
      label.textContent = `${numberFormat.format(index * step)} people`;
      return label;
    })
  );
}

function renderBars(monthsCount, totals, domainMax) {
  barRows.replaceChildren(
    ...Array.from({ length: monthsCount }, (_, index) => {
      const month = index + 1;
      const monthProspects = Math.round((totals.prospects * month) / monthsCount);
      const monthLeads = Math.round((totals.leads * month) / monthsCount);
      const monthCustomers = Math.round((totals.customers * month) / monthsCount);

      const row = document.createElement("div");
      row.className = "bar-row";
      row.dataset.month = String(month);
      row.dataset.prospects = numberFormat.format(monthProspects);
      row.dataset.leads = numberFormat.format(monthLeads);
      row.dataset.customers = numberFormat.format(monthCustomers);

      const tick = document.createElement("span");
      tick.className = "bar-tick";
      tick.textContent = month;

      const track = document.createElement("div");
      track.className = "bar-track";
      track.append(
        createBar("bar--prospects", monthProspects, domainMax),
        createBar("bar--leads", monthLeads, domainMax),
        createBar("bar--customers", monthCustomers, domainMax)
      );

      row.append(tick, track);
      return row;
    })
  );
}

const pies = {
  prospect: {
    pie: document.querySelector("#prospect-pie"),
    yes: document.querySelector("#prospect-pie-yes"),
    no: document.querySelector("#prospect-pie-no"),
    label: "Prospect response"
  },
  lead: {
    pie: document.querySelector("#lead-pie"),
    yes: document.querySelector("#lead-pie-yes"),
    no: document.querySelector("#lead-pie-no"),
    label: "Lead conversion"
  }
};

function renderPie({ pie, yes, no, label }, yesValue, total) {
  const noValue = Math.max(0, total - yesValue);
  const yesPercent = total > 0 ? (yesValue / total) * 100 : 0;
  pie.style.setProperty("--yes", `${yesPercent}%`);
  pie.setAttribute("aria-label", `${label}: ${Math.round(yesPercent)}%`);
  yes.textContent = `${numberFormat.format(yesValue)} (${Math.round(yesPercent)}%)`;
  no.textContent = `${numberFormat.format(noValue)} (${Math.round(total > 0 ? 100 - yesPercent : 0)}%)`;
}

function createBar(className, value, domainMax) {
  const bar = document.createElement("div");
  bar.className = `bar ${className}`;
  bar.style.width = `${Math.min(100, (value / domainMax) * 100)}%`;
  return bar;
}

function showTooltip(event) {
  const row = event.target.closest(".bar-row");
  if (!row) {
    tooltip.hidden = true;
    return;
  }

  tooltip.hidden = false;
  tooltip.querySelector('[data-field="month"]').textContent = `Month #${row.dataset.month}`;
  tooltip.querySelector('[data-field="prospects"]').textContent = row.dataset.prospects;
  tooltip.querySelector('[data-field="leads"]').textContent = row.dataset.leads;
  tooltip.querySelector('[data-field="customers"]').textContent = row.dataset.customers;

  const chartRect = chart.getBoundingClientRect();
  const left = event.clientX - chartRect.left + 14;
  const top = event.clientY - chartRect.top - tooltip.offsetHeight / 2;
  tooltip.style.left = `${Math.min(left, chartRect.width - tooltip.offsetWidth - 4)}px`;
  tooltip.style.top = `${Math.max(2, Math.min(top, chartRect.height - tooltip.offsetHeight - 2))}px`;
}

function hideTooltip() {
  tooltip.hidden = true;
}

function updateForecast() {
  const revenue = Math.max(0, Number(revenueInput.value) || 0);
  const orderValue = readPositiveNumber(orderValueInput, 1);
  const leadRate = readPositiveNumber(leadRateInput, 1);
  const prospectRate = readPositiveNumber(prospectRateInput, 1);

  // Customers come straight from the revenue target; leads and prospects are
  // derived backwards through the funnel using the response-rate sliders.
  const customers = Math.ceil(revenue / orderValue);
  const leads = Math.ceil((customers * 100) / leadRate);
  const prospects = Math.ceil((leads * 100) / prospectRate);

  const start = parseDate(campaignStartInput.value, "2026-05-08");
  let end = parseDate(campaignEndInput.value, "2026-11-04");
  campaignEndInput.min = campaignStartInput.value;
  if (end < start) {
    end = new Date(start);
    campaignEndInput.value = campaignStartInput.value;
  }
  const monthsCount = computeMonthsCount(start, end);

  const step = niceStep(prospects / TICK_COUNT);
  const domainMax = step * TICK_COUNT;

  outputs.prospects.textContent = numberFormat.format(prospects);
  outputs.leads.textContent = numberFormat.format(leads);
  outputs.customers.textContent = numberFormat.format(customers);

  const leadsPercent = (leads / prospects) * 100;
  const customersPercent = (customers / prospects) * 100;
  outputs.leadsPercent.textContent = `${Math.round(leadsPercent)}%`;
  outputs.customersPercent.textContent = `${Math.round(customersPercent)}%`;
  outputs.leadRate.textContent = `${leadRate.toFixed(2)}%`;
  outputs.prospectRate.textContent = `${prospectRate.toFixed(2)}%`;

  progresses.prospects.style.width = "100%";
  progresses.leads.style.width = `${Math.min(100, leadsPercent)}%`;
  progresses.customers.style.width = `${Math.min(100, customersPercent)}%`;

  renderPie(pies.prospect, leads, prospects);
  renderPie(pies.lead, customers, leads);

  renderAxis(step);
  renderBars(monthsCount, { prospects, leads, customers }, domainMax);
  updateCurrency();

  document.title = `LeadPredictor — ${numberFormat.format(prospects)} prospects needed`;
}

document.querySelector("#calculator-form").addEventListener("submit", (event) => {
  event.preventDefault();
});

barRows.addEventListener("mousemove", showTooltip);
barRows.addEventListener("mouseleave", hideTooltip);

[
  revenueInput,
  orderValueInput,
  leadRateInput,
  prospectRateInput,
  currencyInput,
  campaignStartInput,
  campaignEndInput
].forEach((element) => {
  element.addEventListener("input", updateForecast);
  element.addEventListener("change", updateForecast);
});

updateForecast();
