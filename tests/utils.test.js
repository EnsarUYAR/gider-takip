import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toISODate, addDays, getMondayOfDate, isInLastThreeDaysOfMonth, formatDateTR, formatMonthTitle } from '../src/utils/date.js';
import { escapeHtml, formatCurrency } from '../src/utils/format.js';
import { buildCsv } from '../src/features/exportCsv.js';
import { buildSampleExpenses } from '../src/services/sampleData.js';

test('getMondayOfDate: pazar ve hafta içi', () => {
  assert.equal(toISODate(getMondayOfDate(new Date(2026, 11, 13))), '2026-12-07'); // Pazar
  assert.equal(toISODate(getMondayOfDate(new Date(2026, 11, 11))), '2026-12-07'); // Cuma
  assert.equal(toISODate(getMondayOfDate(new Date(2026, 11, 7))), '2026-12-07');  // Pazartesi
});

test('addDays ay/yıl sınırını geçer', () => {
  assert.equal(toISODate(addDays(new Date(2026, 11, 30), 3)), '2027-01-02');
});

test('isInLastThreeDaysOfMonth', () => {
  assert.deepEqual(isInLastThreeDaysOfMonth(new Date(2026, 11, 31)), { isLastThree: true, daysLeft: 1 });
  assert.deepEqual(isInLastThreeDaysOfMonth(new Date(2026, 11, 29)), { isLastThree: true, daysLeft: 3 });
  assert.equal(isInLastThreeDaysOfMonth(new Date(2026, 11, 28)).isLastThree, false);
  assert.equal(isInLastThreeDaysOfMonth(new Date(2028, 1, 29)).isLastThree, true); // artık yıl şubat sonu
});

test('biçimlendirme', () => {
  assert.equal(formatDateTR('2026-12-11'), '11.12.2026');
  assert.equal(formatMonthTitle('2026-12'), 'Aralık 2026');
  assert.equal(escapeHtml('<b a="1">&\'</b>'), '&lt;b a=&quot;1&quot;&gt;&amp;&#39;&lt;/b&gt;');
  assert.match(formatCurrency(1234.5), /1\.234,50/);
});

test('CSV: BOM, noktalı virgül, tırnak kaçışı, virgüllü tutar', () => {
  const csv = buildCsv([{ date: '2026-12-01', category: 'Market/Gıda', desc: 'a "b"', payment: 'Nakit', isSpecial: false, specialNote: '', amount: 12.5 }]);
  assert.ok(csv.startsWith('\uFEFFTarih;Kategori'));
  assert.ok(csv.includes('"a ""b""";"Nakit";Hayır;"";12,50'));
});

test('örnek veri 4 kayıt ve bu haftada', () => {
  const s = buildSampleExpenses(new Date(2026, 11, 11));
  assert.equal(s.length, 4);
  assert.equal(s[0].date, '2026-12-07');
  assert.equal(s[3].date, '2026-12-11');
});
