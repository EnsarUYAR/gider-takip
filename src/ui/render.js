import { getMonthExpenses, getSelectedMonth, getWeekDaysData } from '../selectors.js';
import { formatMonthTitle } from '../utils/date.js';
import { renderWeeklyChart } from './weeklyChart.js';
import { renderSummaryCards } from './summaryCards.js';
import { renderCategoryBars } from './categoryBars.js';
import { renderTable } from './expenseTable.js';
import { refreshIcons } from './icons.js';

export function renderAll() {
  document.getElementById('active-month-badge').textContent = formatMonthTitle(getSelectedMonth());

  const weekDays = getWeekDaysData();
  const monthItems = getMonthExpenses();

  renderWeeklyChart(weekDays);
  renderSummaryCards(weekDays, monthItems);
  renderCategoryBars(monthItems);
  renderTable();
  refreshIcons();
}

export { renderTable };
