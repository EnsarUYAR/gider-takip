import { state } from '../state.js';
import { TURKISH_MONTHS } from '../config/constants.js';
import { formatCurrency } from '../utils/format.js';
import { formatDateTR, toISODate } from '../utils/date.js';

export function renderWeeklyChart(weekDays) {
  const grid = document.getElementById('weekly-grid');
  const todayISO = toISODate(new Date());
  const first = weekDays[0];
  const last = weekDays[6];

  document.getElementById('weekly-range-label').textContent =
    `${first.dayNum} ${TURKISH_MONTHS[first.dateObj.getMonth()]} – ${last.dayNum} ${TURKISH_MONTHS[last.dateObj.getMonth()]} ${last.dateObj.getFullYear()}`;

  const maxDailyTotal = Math.max(...weekDays.map((d) => d.total), 1);

  grid.innerHTML = weekDays.map((day) => {
    const isToday = day.iso === todayISO;
    const isSelected = day.iso === state.selectedDayFilter;
    const barPct = day.total > 0 ? Math.max(12, Math.round((day.total / maxDailyTotal) * 100)) : 0;

    let cardStyle = 'bg-slate-50/70 border-slate-200 hover:border-indigo-300 hover:bg-white';
    if (isSelected) cardStyle = 'bg-indigo-50/80 border-indigo-500 ring-2 ring-indigo-500/20';
    else if (isToday) cardStyle = 'bg-white border-indigo-300 shadow-xs';

    return `
      <button type="button" data-action="select-day" data-date="${day.iso}"
        class="text-left rounded-xl border p-3.5 transition-all flex flex-col justify-between cursor-pointer group ${cardStyle}">
        <div>
          <div class="flex items-center justify-between gap-1">
            <span class="text-xs font-bold ${isToday || isSelected ? 'text-indigo-700' : 'text-slate-700'}">${day.dayShort}</span>
            ${isToday ? '<span class="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-indigo-600 text-white">Bugün</span>' : `<span class="text-[11px] text-slate-400">${day.dayNum} ${day.monthShort}</span>`}
          </div>
          <div class="mt-2.5">
            <div class="text-sm sm:text-base font-bold ${day.total > 0 ? 'text-slate-900' : 'text-slate-400'}">${formatCurrency(day.total)}</div>
            <div class="text-[11px] text-slate-500 mt-0.5 flex items-center gap-1">
              <span>${day.count > 0 ? `${day.count} harcama` : 'Harcama yok'}</span>
              ${day.hasSpecial ? '<span class="inline-block w-1.5 h-1.5 rounded-full bg-amber-500" title="O aya özel gider içerir"></span>' : ''}
            </div>
          </div>
        </div>
        <div class="mt-3 pt-2">
          <div class="w-full h-2 bg-slate-200/80 rounded-full overflow-hidden">
            <div class="h-full rounded-full transition-all duration-300 ${isSelected ? 'bg-indigo-600' : (day.hasSpecial ? 'bg-amber-500' : 'bg-indigo-500')}" style="width: ${barPct}%"></div>
          </div>
        </div>
      </button>`;
  }).join('');

  renderDayFilterIndicators();
}

function renderDayFilterIndicators() {
  const banner = document.getElementById('selected-day-banner');
  const chip = document.getElementById('filter-day-chip');

  if (state.selectedDayFilter) {
    const formatted = formatDateTR(state.selectedDayFilter);
    banner.classList.remove('hidden');
    banner.classList.add('flex');
    document.getElementById('selected-day-text').textContent = `Seçili gün filtresi aktif: ${formatted}`;
    chip.classList.remove('hidden');
    chip.classList.add('inline-flex');
    document.getElementById('filter-day-chip-label').textContent = formatted;
  } else {
    banner.classList.add('hidden');
    banner.classList.remove('flex');
    chip.classList.add('hidden');
    chip.classList.remove('inline-flex');
  }
}
