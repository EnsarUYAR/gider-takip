import { TURKISH_MONTHS } from '../config/constants.js';

export function toISODate(dateObj) {
  const yyyy = dateObj.getFullYear();
  const mm = String(dateObj.getMonth() + 1).padStart(2, '0');
  const dd = String(dateObj.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export function addDays(dateObj, days) {
  const d = new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate());
  d.setDate(d.getDate() + days);
  return d;
}

/** Verilen tarihin haftasının Pazartesi gününü döndürür. */
export function getMondayOfDate(dateObj) {
  const d = new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate());
  const day = d.getDay(); // Pazar=0 ... Cumartesi=6
  d.setDate(d.getDate() + (day === 0 ? -6 : 1 - day));
  return d;
}

export function formatMonthTitle(yyyyMm) {
  if (!yyyyMm || !yyyyMm.includes('-')) return '';
  const [y, m] = yyyyMm.split('-').map(Number);
  return `${TURKISH_MONTHS[m - 1]} ${y}`;
}

export function formatDateTR(isoDate) {
  const [y, m, d] = isoDate.split('-');
  return `${d}.${m}.${y}`;
}

/** Ayın son 3 günü içinde miyiz? daysLeft: bugün dahil kalan gün. */
export function isInLastThreeDaysOfMonth(dateObj) {
  const totalDays = new Date(dateObj.getFullYear(), dateObj.getMonth() + 1, 0).getDate();
  const remaining = totalDays - dateObj.getDate();
  return { isLastThree: remaining >= 0 && remaining <= 2, daysLeft: remaining + 1 };
}
