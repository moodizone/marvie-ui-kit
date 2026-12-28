/** A day without a time or a time zone: "2026-04-20". These sort and compare as plain text. */
export type DayKey = string;
/** "2026-04" */
export type MonthKey = string;

const two = (number: number) => String(number).padStart(2, '0');

/** The day on the phone's own clock. `toISOString()` would give the day in London. */
export const toDayKey = (date: Date): DayKey =>
  `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`;

export const monthOf = (day: DayKey): MonthKey => day.slice(0, 7);

function firstDay(month: MonthKey) {
  const [year = 0, number = 1] = month.split('-').map(Number);
  return new Date(year, number - 1, 1);
}

export function addMonths(month: MonthKey, count: number): MonthKey {
  const date = firstDay(month);
  date.setMonth(date.getMonth() + count);
  return monthOf(toDayKey(date));
}

export type CalendarDay = { key: DayKey; day: number; weekday: number; inMonth: boolean };

/** The weeks of a month, filled up with days from the months around it. 0 is Sunday. */
export function monthWeeks(month: MonthKey, weekStart: number): CalendarDay[][] {
  const first = firstDay(month);
  const before = (first.getDay() - weekStart + 7) % 7;
  const length = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();

  return Array.from({ length: Math.ceil((before + length) / 7) }, (_, week) =>
    Array.from({ length: 7 }, (_, column) => {
      const date = new Date(first.getFullYear(), first.getMonth(), 1 - before + week * 7 + column);
      return {
        key: toDayKey(date),
        day: date.getDate(),
        weekday: date.getDay(),
        inMonth: date.getMonth() === first.getMonth(),
      };
    }),
  );
}

export type DayRange = { start: DayKey; end: DayKey };

/** The columns of one week that a range covers, or null. Tells which of its ends are in this week. */
export function rangeInWeek(week: CalendarDay[], { end, start }: DayRange) {
  const covered = week.flatMap(({ key }, column) => (key >= start && key <= end ? [column] : []));
  const [from, to] = [covered[0], covered.at(-1)];
  if (from === undefined || to === undefined) return null;
  return { from, to, starts: week[from]?.key === start, ends: week[to]?.key === end };
}
