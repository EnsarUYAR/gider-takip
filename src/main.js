import { state } from './state.js';
import { loadExpenses } from './services/storage.js';
import { getMondayOfDate, toISODate } from './utils/date.js';
import { renderAll, renderTable } from './ui/render.js';
import { refreshIcons } from './ui/icons.js';
import { openEditModal, closeEditModal } from './ui/modal.js';
import { handleAddExpense, handleEditExpense, deleteExpense, loadSampleDataIfEmpty } from './features/expenses.js';
import {
  changeMonth, changeWeek, goToCurrentWeek, onMonthSelectorChange,
  selectDayFromWeeklyChart, clearDayFilter, toggleSpecialFilter,
} from './features/navigation.js';
import {
  checkAndShowCharityReminder, handleCharityDone, handleCharityNotYet,
  quickFillCharityExpense, testCharityReminder,
} from './features/charity.js';
import { exportToCSV } from './features/exportCsv.js';

// HTML'deki data-action değerleri -> işleyici fonksiyonlar
const ACTIONS = {
  'charity-done': handleCharityDone,
  'charity-not-yet': handleCharityNotYet,
  'charity-quick-fill': quickFillCharityExpense,
  'charity-test': testCharityReminder,
  'close-edit-modal': closeEditModal,
  'export-csv': exportToCSV,
  'week-prev': () => changeWeek(-1),
  'week-next': () => changeWeek(1),
  'week-current': goToCurrentWeek,
  'clear-day-filter': clearDayFilter,
  'load-samples': () => loadSampleDataIfEmpty(true),
  'toggle-special': toggleSpecialFilter,
  'select-day': (el) => selectDayFromWeeklyChart(el.dataset.date),
  'edit-expense': (el) => openEditModal(el.dataset.id),
  'delete-expense': (el) => deleteExpense(el.dataset.id),
};

function bindEvents() {
  const $ = (id) => document.getElementById(id);

  // Tek noktadan tıklama yönetimi (event delegation)
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    const handler = el && ACTIONS[el.dataset.action];
    if (handler) handler(el);
  });

  $('month-selector').addEventListener('change', onMonthSelectorChange);
  $('prev-month-btn').addEventListener('click', () => changeMonth(-1));
  $('next-month-btn').addEventListener('click', () => changeMonth(1));
  $('expense-form').addEventListener('submit', handleAddExpense);
  $('edit-form').addEventListener('submit', handleEditExpense);

  // Özel not yazılınca "O Aya Özel" kutusunu otomatik işaretle
  [['exp-special-note', 'exp-is-special'], ['edit-special-note', 'edit-is-special']].forEach(([note, box]) => {
    $(note).addEventListener('input', (e) => {
      if (e.target.value.trim().length > 0) $(box).checked = true;
    });
  });

  $('search-input').addEventListener('input', renderTable);
  $('filter-category').addEventListener('change', renderTable);
}

function init() {
  refreshIcons();
  state.expenses = loadExpenses();

  const today = new Date();
  const todayStr = toISODate(today);
  state.activeWeekMonday = getMondayOfDate(today);
  document.getElementById('month-selector').value = todayStr.slice(0, 7);
  document.getElementById('exp-date').value = todayStr;

  loadSampleDataIfEmpty(false); // ilk açılışta örnek veri
  bindEvents();
  renderAll();
  checkAndShowCharityReminder(false);
}

init();
