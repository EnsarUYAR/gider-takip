import { CATEGORY_STYLES } from '../config/constants.js';
import { escapeHtml, formatCurrency } from '../utils/format.js';

export function renderCategoryBars(monthItems) {
  const container = document.getElementById('category-bars');
  const total = monthItems.reduce((s, i) => s + i.amount, 0);

  if (monthItems.length === 0 || total === 0) {
    container.innerHTML = '<p class="text-xs text-slate-400 py-8 text-center">Bu ay için kategori dağılımı gösterecek veri bulunmuyor.</p>';
    return;
  }

  const totals = {};
  monthItems.forEach((i) => { totals[i.category] = (totals[i.category] || 0) + i.amount; });

  container.innerHTML = Object.entries(totals).sort((a, b) => b[1] - a[1]).map(([cat, amount]) => {
    const pct = Math.round((amount / total) * 100);
    const style = CATEGORY_STYLES[cat] || CATEGORY_STYLES['Diğer'];
    return `
      <div>
        <div class="flex items-center justify-between text-xs mb-1">
          <span class="font-medium text-slate-700">${escapeHtml(cat)}</span>
          <span class="text-slate-600 font-semibold">${formatCurrency(amount)} <span class="text-slate-400 font-normal">(%${pct})</span></span>
        </div>
        <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
          <div class="${style.bar} h-full rounded-full transition-all duration-300" style="width: ${pct}%"></div>
        </div>
      </div>`;
  }).join('');
}
