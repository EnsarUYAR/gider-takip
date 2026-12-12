import { state } from '../state.js';

export function openEditModal(id) {
  const item = state.expenses.find((e) => e.id === id);
  if (!item) return;

  document.getElementById('edit-id').value = item.id;
  document.getElementById('edit-date').value = item.date;
  document.getElementById('edit-amount').value = item.amount;
  document.getElementById('edit-category').value = item.category;
  document.getElementById('edit-payment').value = item.payment;
  document.getElementById('edit-desc').value = item.desc;
  document.getElementById('edit-is-special').checked = item.isSpecial;
  document.getElementById('edit-special-note').value = item.specialNote || '';

  const modal = document.getElementById('edit-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

export function closeEditModal() {
  const modal = document.getElementById('edit-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}
