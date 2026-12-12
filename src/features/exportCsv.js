import { getMonthExpenses, getSelectedMonth } from '../selectors.js';
import { formatMonthTitle } from '../utils/date.js';
import { showToast } from '../ui/toast.js';

const quote = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;

export function buildCsv(items) {
  const headers = ['Tarih', 'Kategori', 'Açıklama', 'Ödeme Yöntemi', 'O Aya Özel mi?', 'O Aya Özel Not', 'Tutar (TL)'];
  const rows = items.map((i) => [
    i.date,
    quote(i.category),
    quote(i.desc),
    quote(i.payment),
    i.isSpecial ? 'Evet' : 'Hayır',
    quote(i.specialNote),
    i.amount.toFixed(2).replace('.', ','),
  ]);
  // UTF-8 BOM: Excel'de Türkçe karakterler düzgün açılsın
  return '\uFEFF' + [headers.join(';'), ...rows.map((r) => r.join(';'))].join('\n');
}

export function exportToCSV() {
  const items = getMonthExpenses();
  if (items.length === 0) {
    showToast('Dışa aktarılacak gider kaydı bulunmuyor.', 'error');
    return;
  }
  const month = getSelectedMonth();
  const blob = new Blob([buildCsv(items)], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `giderler_${month}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  showToast(`${formatMonthTitle(month)} giderleri CSV olarak indirildi.`, 'success');
}
