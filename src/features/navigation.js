import { state } from '../state.js';
import { addDays, getMondayOfDate, toISODate } from '../utils/date.js';
import { getSelectedMonth } from '../selectors.js';
import { renderAll, renderTable } from '../ui/render.js';

const $ = (id) => document.getElementById(id);

export function syncFormDateWithSelectedMonth() {
  const month = getSelectedMonth();
  const input = $('exp-date');
  if (!input.value.startsWith(month)) {
    const todayStr = toISODate(new Date());
    input.value = todayStr.startsWith(month) ? todayStr : `${month}-01`;
  }
}

/** Ay seçici elle değiştirildiğinde. */
export function onMonthSelectorChange() {
  state.selectedDayFilter = null;
  syncFormDateWithSelectedMonth();
  const [y, m] = getSelectedMonth().split('-').map(Number);
  state.activeWeekMonday = getMondayOfDate(new Date(y, m - 1, 1));
  renderAll();
}

export function changeMonth(delta) {
  const [y, m] = getSelectedMonth().split('-').map(Number);
  const target = new Date(y, (m - 1) + delta, 1);
  $('month-selector').value = toISODate(target).slice(0, 7);
  state.selectedDayFilter = null;
  syncFormDateWithSelectedMonth();
  state.activeWeekMonday = getMondayOfDate(target);
  renderAll();
}

export function changeWeek(delta) {
  state.activeWeekMonday = addDays(state.activeWeekMonday, delta * 7);
  // Haftanın orta günü (Çarşamba) üzerinden ay seçiciyi senkronize tut
  $('month-selector').value = toISODate(addDays(state.activeWeekMonday, 2)).slice(0, 7);
  renderAll();
}

export function goToCurrentWeek() {
  const today = new Date();
  state.activeWeekMonday = getMondayOfDate(today);
  $('month-selector').value = toISODate(today).slice(0, 7);
  state.selectedDayFilter = null;
  renderAll();
}

export function selectDayFromWeeklyChart(isoDate) {
  if (state.selectedDayFilter === isoDate) {
    state.selectedDayFilter = null;
  } else {
    state.selectedDayFilter = isoDate;
    $('exp-date').value = isoDate;
    $('month-selector').value = isoDate.slice(0, 7);
  }
  renderAll();
}

export function clearDayFilter() {
  state.selectedDayFilter = null;
  renderAll();
}

export function toggleSpecialFilter() {
  state.onlySpecialFilter = !state.onlySpecialFilter;
  const btn = $('filter-special-btn');
  const off = ['bg-amber-50', 'text-amber-800', 'border-amber-300'];
  const on = ['bg-amber-500', 'text-white', 'border-amber-600', 'shadow-xs'];
  btn.classList.remove(...(state.onlySpecialFilter ? off : on));
  btn.classList.add(...(state.onlySpecialFilter ? on : off));
  renderTable();
}
