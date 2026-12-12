import { state } from '../state.js';
import { CHARITY_CATEGORY } from '../config/constants.js';
import { getCharityDoneMonths, setCharityDoneForMonth } from '../services/storage.js';
import { isInLastThreeDaysOfMonth, toISODate } from '../utils/date.js';
import { showToast } from '../ui/toast.js';
import { refreshIcons } from '../ui/icons.js';

const banner = () => document.getElementById('charity-reminder-banner');
const currentMonth = () => toISODate(new Date()).slice(0, 7);

function hasCharityExpenseInMonth(yyyyMm) {
  return state.expenses.some((item) =>
    item.date.startsWith(yyyyMm) &&
    (item.category === CHARITY_CATEGORY || item.category.toLowerCase().includes('hayır')));
}

/**
 * Banner koşulları: ayın son 3 günü + bu ay hayır gideri yok +
 * bu ay "Yaptım" denmemiş + bu oturumda "Henüz yapmadım" denmemiş.
 */
export function checkAndShowCharityReminder(isTestMode = false) {
  const today = new Date();
  const month = currentMonth();
  const daysBadge = document.getElementById('charity-days-left-badge');
  const { isLastThree, daysLeft } = isInLastThreeDaysOfMonth(today);

  if (isTestMode) {
    daysBadge.textContent = isLastThree ? `Ayın bitimine ${daysLeft} gün kaldı` : 'Önizleme Modu (Ayın Son 3 Günü Görünümü)';
    banner().classList.remove('hidden');
    refreshIcons();
    return;
  }

  const shouldShow = isLastThree
    && !hasCharityExpenseInMonth(month)
    && !getCharityDoneMonths()[month]
    && !state.charityDismissedForSession;

  if (shouldShow) {
    daysBadge.textContent = daysLeft === 1 ? 'Ayın son günü!' : `Ayın bitimine ${daysLeft} gün kaldı`;
    banner().classList.remove('hidden');
    refreshIcons();
  } else {
    banner().classList.add('hidden');
  }
}

export function handleCharityDone() {
  setCharityDoneForMonth(currentMonth());
  banner().classList.add('hidden');
  showToast('Harika! Bu ay için hayır hatırlatıcısı kapatıldı, gelecek ay tekrar kontrol edilecek.', 'success');
}

export function handleCharityNotYet() {
  state.charityDismissedForSession = true;
  banner().classList.add('hidden');
  showToast('Hatırlatıcı şimdilik gizlendi. Uygulamayı tekrar açtığınızda yeniden hatırlatılacak.', 'info');
}

export function quickFillCharityExpense() {
  banner().classList.add('hidden');
  document.getElementById('exp-date').value = toISODate(new Date());
  document.getElementById('exp-category').value = CHARITY_CATEGORY;
  const desc = document.getElementById('exp-desc');
  if (!desc.value.trim()) desc.value = 'Aylık hayır / bağış';
  const amount = document.getElementById('exp-amount');
  amount.scrollIntoView({ behavior: 'smooth', block: 'center' });
  amount.focus();
}

export function testCharityReminder() {
  state.charityDismissedForSession = false;
  checkAndShowCharityReminder(true);
}
