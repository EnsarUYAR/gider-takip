import { CATEGORY_STYLES } from '../config/constants.js';
import { escapeHtml, formatCurrency } from '../utils/format.js';
import { formatDateTR } from '../utils/date.js';
import { getFilteredExpenses } from '../selectors.js';
import { refreshIcons } from './icons.js';

function specialCell(item) {
  if (!item.isSpecial) return '<span class="text-xs text-slate-400 italic">Standart gider</span>';
  const note = item.specialNote ? escapeHtml(item.specialNote) : 'Tek seferlik / aya özel gider';
  return `
    <div class="flex flex-col items-start gap-1">
      <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-amber-100 text-amber-900 border border-amber-300">
        <i data-lucide="sparkles" class="w-3 h-3 text-amber-600"></i>
        O Aya Özel
      </span>
      <span class="text-xs text-amber-950 font-medium leading-snug">${note}</span>
    </div>`;
}

function row(item) {
  const catStyle = CATEGORY_STYLES[item.category] || CATEGORY_STYLES['Diğer'];
  const highlight = item.isSpecial ? 'bg-amber-50/35 hover:bg-amber-50/70' : 'hover:bg-slate-50/80';
  const id = escapeHtml(item.id);
  return `
    <tr class="${highlight} transition-colors">
      <td class="py-3.5 px-4 whitespace-nowrap text-xs font-medium text-slate-600">${formatDateTR(item.date)}</td>
      <td class="py-3.5 px-4 whitespace-nowrap">
        <span class="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium border ${catStyle.badge}">${escapeHtml(item.category)}</span>
      </td>
      <td class="py-3.5 px-4">
        <div class="font-medium text-slate-800 text-sm">${escapeHtml(item.desc)}</div>
        <div class="text-[11px] text-slate-400 mt-0.5 flex items-center gap-1">
          <i data-lucide="credit-card" class="w-3 h-3"></i>
          ${escapeHtml(item.payment)}
        </div>
      </td>
      <td class="py-3.5 px-4 bg-amber-50/25 border-x border-amber-100/60 max-w-xs">${specialCell(item)}</td>
      <td class="py-3.5 px-4 whitespace-nowrap text-right font-bold text-slate-900">${formatCurrency(item.amount)}</td>
      <td class="py-3.5 px-4 whitespace-nowrap text-center">
        <div class="inline-flex items-center gap-1">
          <button type="button" data-action="edit-expense" data-id="${id}" title="Düzenle" class="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition cursor-pointer">
            <i data-lucide="pencil" class="w-4 h-4"></i>
          </button>
          <button type="button" data-action="delete-expense" data-id="${id}" title="Sil" class="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer">
            <i data-lucide="trash-2" class="w-4 h-4"></i>
          </button>
        </div>
      </td>
    </tr>`;
}

export function renderTable() {
  const tbody = document.getElementById('expense-table-body');
  const emptyState = document.getElementById('empty-state');
  const filtered = getFilteredExpenses();

  if (filtered.length === 0) {
    tbody.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }
  emptyState.classList.add('hidden');
  tbody.innerHTML = filtered.map(row).join('');
  refreshIcons();
}
