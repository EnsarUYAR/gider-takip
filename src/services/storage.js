import { STORAGE_KEY, CHARITY_DONE_KEY } from '../config/constants.js';

/** localStorage'dan giderleri okur. Hata/bozuk veri durumunda boş dizi döner. */
export function loadExpenses() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    console.error('Veriler okunamadı:', e);
    return [];
  }
}

/** @returns {boolean} kayıt başarılı mı */
export function saveExpenses(expenses) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
    return true;
  } catch (e) {
    console.error('Veriler kaydedilemedi:', e);
    return false;
  }
}

export function getCharityDoneMonths() {
  try {
    const raw = localStorage.getItem(CHARITY_DONE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function setCharityDoneForMonth(yyyyMm) {
  try {
    const map = getCharityDoneMonths();
    map[yyyyMm] = true;
    localStorage.setItem(CHARITY_DONE_KEY, JSON.stringify(map));
  } catch (e) {
    console.error('Hayır tercihi kaydedilemedi:', e);
  }
}
