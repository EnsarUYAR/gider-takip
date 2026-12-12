import { addDays, getMondayOfDate, toISODate } from '../utils/date.js';

/** Bu haftaya yayılmış gerçekçi örnek giderler. */
export function buildSampleExpenses(today = new Date()) {
  const monday = getMondayOfDate(today);
  const stamp = Date.now();
  const base = { isSpecial: false, specialNote: '' };
  return [
    { ...base, id: `sample_${stamp}_1`, date: toISODate(monday), category: 'Market/Gıda', amount: 840.5,
      desc: 'Haftalık temel mutfak alışverişi', payment: 'Kredi Kartı' },
    { ...base, id: `sample_${stamp}_2`, date: toISODate(addDays(monday, 1)), category: 'Ulaşım/Akaryakıt', amount: 450,
      desc: 'İstanbulkart dolumu ve ulaşım', payment: 'Banka Kartı' },
    { id: `sample_${stamp}_3`, date: toISODate(addDays(monday, 2)), category: 'Fatura/Barınma', amount: 3250,
      desc: 'Yıllık zorunlu trafik sigortası yenilemesi', payment: 'Kredi Kartı',
      isSpecial: true, specialNote: 'Sadece bu aya özel yıllık sigorta ödemesi' },
    { ...base, id: `sample_${stamp}_4`, date: toISODate(today), category: 'Yeme-İçme', amount: 265,
      desc: 'Öğle yemeği ve kahve', payment: 'Nakit' },
  ];
}
