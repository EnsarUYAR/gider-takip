import { state } from '../state.js';
import { saveExpenses } from '../services/storage.js';
import { buildSampleExpenses } from '../services/sampleData.js';
import { getMondayOfDate } from '../utils/date.js';
import { showToast } from '../ui/toast.js';
import { renderAll } from '../ui/render.js';
import { closeEditModal } from '../ui/modal.js';
import { checkAndShowCharityReminder } from './charity.js';

const $ = (id) => document.getElementById(id);

function persist() {
  if (!saveExpenses(state.expenses)) {
    showToast('Tarayıcı hafızasına kayıt yapılamadı.', 'error');
  }
}

export function loadSampleDataIfEmpty(forceAdd = false) {
  if (!forceAdd && state.expenses.length > 0) return;
  state.expenses = [...buildSampleExpenses(), ...state.expenses];
  persist();
  if (forceAdd) {
    renderAll();
    showToast('Örnek gider kayıtları eklendi.', 'success');
  }
}

export function handleAddExpense(e) {
  e.preventDefault();
  const date = $('exp-date').value;
  const amount = parseFloat($('exp-amount').value);
  const desc = $('exp-desc').value.trim();
  const specialNote = $('exp-special-note').value.trim();
  const isSpecial = $('exp-is-special').checked || specialNote.length > 0;

  if (!date || isNaN(amount) || amount <= 0 || !desc) {
    showToast('Lütfen tüm zorunlu alanları geçerli şekilde doldurun.', 'error');
    return;
  }

  state.expenses.unshift({
    id: `exp_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    date,
    category: $('exp-category').value,
    amount,
    desc,
    payment: $('exp-payment').value,
    isSpecial,
    specialNote,
  });
  persist();

  // Formu temizle (tarih ve ödeme yöntemi korunur)
  $('exp-amount').value = '';
  $('exp-desc').value = '';
  $('exp-is-special').checked = false;
  $('exp-special-note').value = '';

  // Eklenen kaydın ayına ve haftasına geç
  $('month-selector').value = date.slice(0, 7);
  const [y, m, d] = date.split('-').map(Number);
  state.activeWeekMonday = getMondayOfDate(new Date(y, m - 1, d));

  renderAll();
  checkAndShowCharityReminder(false);
  showToast(isSpecial ? 'O aya özel gider kaydedildi.' : 'Günlük gider kaydedildi.', 'success');
}

export function handleEditExpense(e) {
  e.preventDefault();
  const idx = state.expenses.findIndex((item) => item.id === $('edit-id').value);
  if (idx === -1) return;

  const specialNote = $('edit-special-note').value.trim();
  state.expenses[idx] = {
    ...state.expenses[idx],
    date: $('edit-date').value,
    amount: parseFloat($('edit-amount').value),
    category: $('edit-category').value,
    payment: $('edit-payment').value,
    desc: $('edit-desc').value.trim(),
    isSpecial: $('edit-is-special').checked || specialNote.length > 0,
    specialNote,
  };

  persist();
  closeEditModal();
  renderAll();
  checkAndShowCharityReminder(false);
  showToast('Gider kaydı güncellendi.', 'success');
}

export function deleteExpense(id) {
  state.expenses = state.expenses.filter((item) => item.id !== id);
  persist();
  renderAll();
  checkAndShowCharityReminder(false);
  showToast('Gider kaydı silindi.', 'info');
}
