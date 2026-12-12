/** Uygulamanın tek durum nesnesi. Modüller bunu doğrudan okur/günceller. */
export const state = {
  expenses: [],
  onlySpecialFilter: false,
  selectedDayFilter: null,   // 'YYYY-MM-DD' | null
  activeWeekMonday: null,    // Date
  charityDismissedForSession: false,
};
