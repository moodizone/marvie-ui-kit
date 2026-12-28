import { fireEvent, render, screen } from '@testing-library/react-native';

import { Calendar } from '@/components/ui/calendar';
import { addMonths, monthWeeks, rangeInWeek, toDayKey } from '@/lib/calendar-dates';

test.each([
  ['2026-08', 1, 6, '2026-07-27'],
  ['2026-08', 6, 5, '2026-08-01'],
  ['2026-02', 0, 4, '2026-02-01'],
  ['2028-02', 1, 5, '2028-01-31'],
])('%s with weeks from day %d has %d weeks from %s', (month, weekStart, count, first) => {
  const weeks = monthWeeks(month, weekStart);

  expect(weeks).toHaveLength(count);
  expect(weeks[0]?.[0]?.key).toBe(first);
  expect(weeks.every((week) => week.length === 7)).toBe(true);
  expect(weeks.flat().filter(({ inMonth }) => inMonth)[0]?.day).toBe(1);
});

test('months go over the end of the year', () => {
  expect(addMonths('2026-12', 1)).toBe('2027-01');
  expect(addMonths('2026-01', -1)).toBe('2025-12');
});

test('a day key is the day on this clock, also late at night', () => {
  expect(toDayKey(new Date(2026, 3, 9, 23, 59))).toBe('2026-04-09');
});

test('a range is split over weeks', () => {
  const [, , first = [], second = [], third = []] = monthWeeks('2026-08', 1);
  const range = { start: '2026-08-15', end: '2026-08-18' };

  expect(rangeInWeek(first, range)).toEqual({ from: 5, to: 6, starts: true, ends: false });
  expect(rangeInWeek(second, range)).toEqual({ from: 0, to: 1, starts: false, ends: true });
  expect(rangeInWeek(third, range)).toBeNull();
});

test('choosing a day and another month', async () => {
  const onSelectedChange = jest.fn();
  const onMonthChange = jest.fn();
  await render(
    <Calendar
      events={[
        { start: '2026-08-04' },
        { start: '2026-08-03', end: '2026-08-05' },
        { start: '2026-08-27' },
      ]}
      month="2026-08"
      onMonthChange={onMonthChange}
      onSelectedChange={onSelectedChange}
      selected="2026-08-25"
    />,
  );

  expect(screen.getByText('August 2026')).toBeOnTheScreen();
  expect(screen.getByRole('button', { name: '25 August' })).toBeSelected();
  // A longer event counts on each of its days.
  await fireEvent.press(screen.getByRole('button', { name: '4 August, 2 events' }));
  expect(onSelectedChange).toHaveBeenCalledWith('2026-08-04');
  expect(screen.getByRole('button', { name: '27 August, 1 event' })).toBeOnTheScreen();

  await fireEvent.press(screen.getByRole('button', { name: 'Next month' }));
  expect(onMonthChange).toHaveBeenCalledWith('2026-09');
});
