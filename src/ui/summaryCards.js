import { formatCurrency } from '../utils/format.js';

export function renderSummaryCards(weekDays, monthItems) {
  const weeklyTotal = weekDays.reduce((s, d) => s + d.total, 0);
  const weeklyCount = weekDays.reduce((s, d) => s + d.count, 0);

  const monthTotal = monthItems.reduce((s, i) => s + i.amount, 0);
  const specialItems = monthItems.filter((i) => i.isSpecial);
  const specialTotal = specialItems.reduce((s, i) => s + i.amount, 0);
  const standardTotal = monthTotal - specialTotal;
  const standardPct = monthTotal > 0 ? Math.round((standardTotal / monthTotal) * 100) : 0;

  const set = (id, text) => { document.getElementById(id).textContent = text; };
  set('stat-weekly-total', formatCurrency(weeklyTotal));
  set('stat-weekly-count', `Seçili haftada ${weeklyCount} harcama`);
  set('stat-daily-avg', formatCurrency(weeklyTotal / 7));
  set('stat-daily-note', '7 günlük hafta ortalaması');
  set('stat-standard', formatCurrency(standardTotal));
  set('stat-standard-pct', `Aylık toplamın %${standardPct}'i`);
  set('stat-special', formatCurrency(specialTotal));
  set('stat-special-count', `${specialItems.length} adet tek seferlik gider`);
}
