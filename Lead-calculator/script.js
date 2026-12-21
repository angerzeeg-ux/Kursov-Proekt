const RTL_LOCALES = new Set(["ar-SA", "ur-PK"]);

// Default currency matched to each language's primary country, applied when
// the user switches language. The currency field remains manually overridable.
const DEFAULT_CURRENCY_BY_LOCALE = {
  "en-US": "USD", "bg-BG": "BGN", "de-DE": "EUR", "fr-FR": "EUR",
  "es-ES": "EUR", "ru-RU": "RUB", "pt-PT": "EUR", "ar-SA": "SAR",
  "ja-JP": "JPY", "zh-CN": "CNY", "hi-IN": "INR", "ur-PK": "PKR"
};

// One flat dictionary per locale; keys map 1:1 to data-i18n / data-i18n-aria
// attributes in index.html plus the dynamically built chart/tooltip strings.
const translations = {
  "en-US": {
    language: "Language", currency: "Currency", campaignStart: "Campaign Start",
    campaignEnd: "Campaign End", totalRevenue: "Total Revenue", avgOrderValue: "Avg. Order Value",
    months: "Months", people: "people", prospects: "Prospects", leads: "Leads", customers: "Customers",
    leadResponseRate: "Lead Response Rate", prospectResponseRate: "Prospect Response Rate",
    monthHash: "Month", calculatorAria: "Lead prediction calculator",
    funnelAria: "Predicted funnel results", conversionAria: "Conversion rates",
    titleSuffix: "prospects needed"
  },
  "bg-BG": {
    language: "Език", currency: "Валута", campaignStart: "Начало на кампанията",
    campaignEnd: "Край на кампанията", totalRevenue: "Общ приход", avgOrderValue: "Средна стойност на поръчка",
    months: "Месеци", people: "човека", prospects: "Контакти", leads: "Потенциални клиенти", customers: "Клиенти",
    leadResponseRate: "Процент отговори от потенциални клиенти", prospectResponseRate: "Процент отговори от контакти",
    monthHash: "Месец", calculatorAria: "Калкулатор за прогнозиране на клиенти",
    funnelAria: "Прогнозирани резултати от фунията", conversionAria: "Процент на конверсия",
    titleSuffix: "необходими контакти"
  },
  "de-DE": {
    language: "Sprache", currency: "Währung", campaignStart: "Kampagnenstart",
    campaignEnd: "Kampagnenende", totalRevenue: "Gesamtumsatz", avgOrderValue: "Ø Bestellwert",
    months: "Monate", people: "Personen", prospects: "Interessenten", leads: "Leads", customers: "Kunden",
    leadResponseRate: "Lead-Antwortrate", prospectResponseRate: "Interessenten-Antwortrate",
    monthHash: "Monat", calculatorAria: "Lead-Prognoserechner",
    funnelAria: "Prognostizierte Trichterergebnisse", conversionAria: "Konversionsraten",
    titleSuffix: "benötigte Interessenten"
  },
  "fr-FR": {
    language: "Langue", currency: "Devise", campaignStart: "Début de la campagne",
    campaignEnd: "Fin de la campagne", totalRevenue: "Revenu total", avgOrderValue: "Valeur moyenne de commande",
    months: "Mois", people: "personnes", prospects: "Prospects", leads: "Leads", customers: "Clients",
    leadResponseRate: "Taux de réponse des leads", prospectResponseRate: "Taux de réponse des prospects",
    monthHash: "Mois", calculatorAria: "Calculateur de prévision de prospects",
    funnelAria: "Résultats prévus de l'entonnoir", conversionAria: "Taux de conversion",
    titleSuffix: "prospects nécessaires"
  },
  "es-ES": {
    language: "Idioma", currency: "Moneda", campaignStart: "Inicio de campaña",
    campaignEnd: "Fin de campaña", totalRevenue: "Ingresos totales", avgOrderValue: "Valor medio del pedido",
    months: "Meses", people: "personas", prospects: "Prospectos", leads: "Leads", customers: "Clientes",
    leadResponseRate: "Tasa de respuesta de leads", prospectResponseRate: "Tasa de respuesta de prospectos",
    monthHash: "Mes", calculatorAria: "Calculadora de predicción de clientes potenciales",
    funnelAria: "Resultados previstos del embudo", conversionAria: "Tasas de conversión",
    titleSuffix: "prospectos necesarios"
  },
  "ru-RU": {
    language: "Язык", currency: "Валюта", campaignStart: "Начало кампании",
    campaignEnd: "Конец кампании", totalRevenue: "Общий доход", avgOrderValue: "Средний чек",
    months: "Месяцы", people: "человек", prospects: "Контакты", leads: "Лиды", customers: "Клиенты",
    leadResponseRate: "Процент отклика лидов", prospectResponseRate: "Процент отклика контактов",
    monthHash: "Месяц", calculatorAria: "Калькулятор прогнозирования лидов",
    funnelAria: "Прогнозируемые результаты воронки", conversionAria: "Коэффициенты конверсии",
    titleSuffix: "необходимо контактов"
  },
  "pt-PT": {
    language: "Idioma", currency: "Moeda", campaignStart: "Início da campanha",
    campaignEnd: "Fim da campanha", totalRevenue: "Receita total", avgOrderValue: "Valor médio do pedido",
    months: "Meses", people: "pessoas", prospects: "Prospectos", leads: "Leads", customers: "Clientes",
    leadResponseRate: "Taxa de resposta de leads", prospectResponseRate: "Taxa de resposta de prospectos",
    monthHash: "Mês", calculatorAria: "Calculadora de previsão de leads",
    funnelAria: "Resultados previstos do funil", conversionAria: "Taxas de conversão",
    titleSuffix: "prospectos necessários"
  },
  "ar-SA": {
    language: "اللغة", currency: "العملة", campaignStart: "بداية الحملة",
    campaignEnd: "نهاية الحملة", totalRevenue: "إجمالي الإيرادات", avgOrderValue: "متوسط قيمة الطلب",
    months: "الأشهر", people: "شخص", prospects: "العملاء المحتملون", leads: "العملاء المهتمون", customers: "العملاء",
    leadResponseRate: "معدل استجابة العملاء المهتمين", prospectResponseRate: "معدل استجابة العملاء المحتملين",
    monthHash: "الشهر", calculatorAria: "حاسبة توقع العملاء المحتملين",
    funnelAria: "النتائج المتوقعة لمسار التحويل", conversionAria: "معدلات التحويل",
    titleSuffix: "عميل محتمل مطلوب"
  },
  "ja-JP": {
    language: "言語", currency: "通貨", campaignStart: "キャンペーン開始日",
    campaignEnd: "キャンペーン終了日", totalRevenue: "総収益", avgOrderValue: "平均注文額",
    months: "月数", people: "人", prospects: "見込み客", leads: "リード", customers: "顧客",
    leadResponseRate: "リード反応率", prospectResponseRate: "見込み客反応率",
    monthHash: "月", calculatorAria: "リード予測計算機",
    funnelAria: "予測ファネル結果", conversionAria: "コンバージョン率",
    titleSuffix: "人の見込み客が必要"
  },
  "zh-CN": {
    language: "语言", currency: "货币", campaignStart: "活动开始日期",
    campaignEnd: "活动结束日期", totalRevenue: "总收入", avgOrderValue: "平均订单价值",
    months: "月份", people: "人", prospects: "潜在客户", leads: "线索", customers: "客户",
    leadResponseRate: "线索响应率", prospectResponseRate: "潜在客户响应率",
    monthHash: "月", calculatorAria: "线索预测计算器",
    funnelAria: "预测漏斗结果", conversionAria: "转化率",
    titleSuffix: "需要的潜在客户"
  },
  "hi-IN": {
    language: "भाषा", currency: "मुद्रा", campaignStart: "अभियान आरंभ",
    campaignEnd: "अभियान समाप्ति", totalRevenue: "कुल राजस्व", avgOrderValue: "औसत ऑर्डर मूल्य",
    months: "महीने", people: "लोग", prospects: "संभावित ग्राहक", leads: "लीड्स", customers: "ग्राहक",
    leadResponseRate: "लीड प्रतिक्रिया दर", prospectResponseRate: "संभावित ग्राहक प्रतिक्रिया दर",
    monthHash: "महीना", calculatorAria: "लीड पूर्वानुमान कैलकुलेटर",
    funnelAria: "पूर्वानुमानित फ़नल परिणाम", conversionAria: "रूपांतरण दरें",
    titleSuffix: "आवश्यक संभावित ग्राहक"
  },
  "ur-PK": {
    language: "زبان", currency: "کرنسی", campaignStart: "مہم کا آغاز",
    campaignEnd: "مہم کا اختتام", totalRevenue: "کل آمدنی", avgOrderValue: "اوسط آرڈر ویلیو",
    months: "مہینے", people: "افراد", prospects: "ممکنہ گاہک", leads: "لیڈز", customers: "گاہک",
    leadResponseRate: "لیڈ ریسپانس ریٹ", prospectResponseRate: "ممکنہ گاہک ریسپانس ریٹ",
    monthHash: "مہینہ", calculatorAria: "لیڈ پیشن گوئی کیلکولیٹر",
    funnelAria: "متوقع فنل نتائج", conversionAria: "تبدیلی کی شرح",
    titleSuffix: "درکار ممکنہ گاہک"
  }
};

function getStrings() {
  return translations[languageInput.value] || translations["en-US"];
}

// CJK labels conventionally attach directly to the number with no space.
function formatWithUnit(amount, unit) {
  return /^(ja-JP|zh-CN)$/.test(languageInput.value) ? `${amount}${unit}` : `${amount} ${unit}`;
}

function applyTranslations() {
  const t = getStrings();
  const isRtl = RTL_LOCALES.has(languageInput.value);
  document.documentElement.lang = languageInput.value;
  document.documentElement.dir = isRtl ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (t[key]) element.textContent = t[key];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const key = element.dataset.i18nAria;
    if (t[key]) element.setAttribute("aria-label", t[key]);
  });
}

const revenueInput = document.querySelector("#revenue");
const languageInput = document.querySelector("#language");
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

const numberFormat = () =>
  new Intl.NumberFormat(languageInput.value, { maximumFractionDigits: 0, numberingSystem: "latn" });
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

function addYears(date, years) {
  const result = new Date(date);
  const month = result.getMonth();
  result.setFullYear(result.getFullYear() + years);
  if (result.getMonth() !== month) result.setDate(0);
  return result;
}

function formatDateInput(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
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
  const symbols = {
    USD: "$", EUR: "€", GBP: "£", BGN: "лв", RUB: "₽",
    SAR: "ر.س", JPY: "¥", CNY: "CN¥", INR: "₹", PKR: "₨"
  };
  document.querySelectorAll(".currency-symbol").forEach((element) => {
    element.textContent = symbols[currencyInput.value];
  });
}

function renderAxis(step) {
  const t = getStrings();
  const format = numberFormat();
  gridLines.replaceChildren(
    ...Array.from({ length: TICK_COUNT }, () => document.createElement("i"))
  );
  axis.replaceChildren(
    ...Array.from({ length: TICK_COUNT + 1 }, (_, index) => {
      const label = document.createElement("span");
      label.textContent = formatWithUnit(format.format(index * step), t.people);
      return label;
    })
  );
}

function renderBars(monthsCount, totals, domainMax) {
  const format = numberFormat();
  barRows.replaceChildren(
    ...Array.from({ length: monthsCount }, (_, index) => {
      const month = index + 1;
      const monthProspects = Math.round((totals.prospects * month) / monthsCount);
      const monthLeads = Math.round((totals.leads * month) / monthsCount);
      const monthCustomers = Math.round((totals.customers * month) / monthsCount);

      const row = document.createElement("div");
      row.className = "bar-row";
      row.dataset.month = String(month);
      row.dataset.prospects = format.format(monthProspects);
      row.dataset.leads = format.format(monthLeads);
      row.dataset.customers = format.format(monthCustomers);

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
  const format = numberFormat();
  yes.textContent = `${format.format(yesValue)} (${Math.round(yesPercent)}%)`;
  no.textContent = `${format.format(noValue)} (${Math.round(total > 0 ? 100 - yesPercent : 0)}%)`;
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
  tooltip.querySelector('[data-field="month"]').textContent = `${getStrings().monthHash} #${row.dataset.month}`;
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
  if (end < start) {
    end = new Date(start);
    campaignEndInput.value = formatDateInput(start);
  } else if (end > addYears(start, 1)) {
    end = addYears(start, 1);
    campaignEndInput.value = formatDateInput(end);
  }

  campaignStartInput.min = formatDateInput(addYears(end, -1));
  campaignStartInput.max = formatDateInput(end);
  campaignEndInput.min = formatDateInput(start);
  campaignEndInput.max = formatDateInput(addYears(start, 1));
  const monthsCount = computeMonthsCount(start, end);

  const step = niceStep(prospects / TICK_COUNT);
  const domainMax = step * TICK_COUNT;

  const format = numberFormat();
  outputs.prospects.textContent = format.format(prospects);
  outputs.leads.textContent = format.format(leads);
  outputs.customers.textContent = format.format(customers);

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

  document.title = `LeadPredictor — ${formatWithUnit(format.format(prospects), getStrings().titleSuffix)}`;
}

document.querySelector("#calculator-form").addEventListener("submit", (event) => {
  event.preventDefault();
});

barRows.addEventListener("mousemove", showTooltip);
barRows.addEventListener("mouseleave", hideTooltip);

languageInput.addEventListener("change", () => {
  const defaultCurrency = DEFAULT_CURRENCY_BY_LOCALE[languageInput.value];
  if (defaultCurrency) currencyInput.value = defaultCurrency;
  applyTranslations();
  updateForecast();
});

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

applyTranslations();

updateForecast();
