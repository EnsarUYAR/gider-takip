import { state } from './state.js';
import { TURKISH_DAYS_SHORT, TURKISH_DAYS_FULL, TURKISH_MONTHS } from './config/constants.js';
import { addDays, toISODate } from './utils/date.js';

export const getSelectedMonth = () => document.getElementById('month-selector').value; // YYYY-MM

export function getMonthExpenses() {
  const month = getSelectedMonth();
  return state.expenses
    .filter((item) => item.date.startsWith(month))
    .sort((a, b) => b.date.localeCompare(a.date));
}

/** Tablo için arama + kategori + özel + gün filtrelerini uygular. */
export function getFilteredExpenses() {
  const query = document.getElementById('search-input').value.trim().toLowerCase();
  const catFilter = document.getElementById('filter-category').value;

  let list = state.selectedDayFilter
    ? state.expenses.filter((i) => i.date === state.selectedDayFilter)
    : getMonthExpenses();

  if (state.onlySpecialFilter) list = list.filter((i) => i.isSpecial);
  if (catFilter !== 'ALL') list = list.filter((i) => i.category === catFilter);
  if (query) {
    list = list.filter((i) =>
      i.desc.toLowerCase().includes(query) ||
      (i.specialNote && i.specialNote.toLowerCase().includes(query)) ||
      i.payment.toLowerCase().includes(query));
  }
  return list;
}

export function getWeekDaysData() {
  const days = [];
  for (let i = 0; i < 7; i++) {
    const d = addDays(state.activeWeekMonday, i);
    const iso = toISODate(d);
    const items = state.expenses.filter((e) => e.date === iso);
    days.push({
      index: i,
      dateObj: d,
      iso,
      dayShort: TURKISH_DAYS_SHORT[i],
      dayFull: TURKISH_DAYS_FULL[i],
      dayNum: d.getDate(),
      monthShort: TURKISH_MONTHS[d.getMonth()].slice(0, 3),
      items,
      count: items.length,
      total: items.reduce((sum, e) => sum + e.amount, 0),
      hasSpecial: items.some((e) => e.isSpecial),
    });
  }
  return days;
}
