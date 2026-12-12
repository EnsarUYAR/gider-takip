export const STORAGE_KEY = 'daily_expenses_tr_v2';
export const CHARITY_DONE_KEY = 'charity_reminder_done_months_v1';
export const CHARITY_CATEGORY = 'Hayır / Bağış';

// Kategori renk haritası (Tailwind sınıfları)
export const CATEGORY_STYLES = {
  'Market/Gıda':      { badge: 'bg-emerald-50 text-emerald-700 border-emerald-200', bar: 'bg-emerald-500' },
  'Ulaşım/Akaryakıt': { badge: 'bg-sky-50 text-sky-700 border-sky-200', bar: 'bg-sky-500' },
  'Fatura/Barınma':   { badge: 'bg-indigo-50 text-indigo-700 border-indigo-200', bar: 'bg-indigo-500' },
  'Yeme-İçme':        { badge: 'bg-orange-50 text-orange-700 border-orange-200', bar: 'bg-orange-500' },
  'Sağlık':           { badge: 'bg-rose-50 text-rose-700 border-rose-200', bar: 'bg-rose-500' },
  'Giyim':            { badge: 'bg-purple-50 text-purple-700 border-purple-200', bar: 'bg-purple-500' },
  [CHARITY_CATEGORY]: { badge: 'bg-teal-50 text-teal-800 border-teal-300', bar: 'bg-teal-600' },
  'Diğer':            { badge: 'bg-slate-100 text-slate-700 border-slate-200', bar: 'bg-slate-500' },
};

export const TURKISH_MONTHS = [
  'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
  'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık',
];
export const TURKISH_DAYS_SHORT = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
export const TURKISH_DAYS_FULL = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
