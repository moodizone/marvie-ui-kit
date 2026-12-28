import { Pressable, View, type ViewProps } from 'react-native';

import { ChevronIcon } from '@/components/ui/icons';
import { Text } from '@/components/ui/text';
import {
  addMonths,
  type CalendarDay,
  type DayKey,
  type DayRange,
  type MonthKey,
  monthWeeks,
  rangeInWeek,
} from '@/lib/calendar-dates';
import { type ThemeColor, useThemeColors } from '@/lib/use-theme-color';
import { cn } from '@/lib/utils';

export type CalendarItem = {
  start: DayKey;
  /** The last day. With an end, it is a line under those days; without one, a dot. */
  end?: DayKey;
  color?: ThemeColor;
};

export type CalendarProps = Omit<ViewProps, 'children'> & {
  month: MonthKey;
  /** Shows the name of the month with two arrows. */
  onMonthChange?: (month: MonthKey) => void;
  selected?: DayKey;
  onSelectedChange?: (day: DayKey) => void;
  events?: CalendarItem[];
  /** Days with a band behind them, e.g. a holiday. */
  highlight?: DayRange;
  today?: DayKey;
  /** 0 is Sunday, 1 is Monday, 6 is Saturday. */
  weekStart?: 0 | 1 | 6;
  /** Days of the week in a lighter colour. */
  weekend?: number[];
  /** From Sunday to Saturday. */
  weekdayLabels?: string[];
  /** From January to December. */
  monthLabels?: string[];
  previousLabel?: string;
  nextLabel?: string;
  /** Added for screen readers to days with events. */
  eventsLabel?: (count: number) => string;
};

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
const WEEKEND = [0, 6];
/** More dots than this do not fit under a day. */
const MAX_DOTS = 3;
const DEFAULT_COLOR: ThemeColor = '--color-primary';

export function Calendar({
  className,
  events = [],
  eventsLabel = (count) => (count === 1 ? '1 event' : `${count} events`),
  highlight,
  month,
  monthLabels = MONTHS,
  nextLabel = 'Next month',
  onMonthChange,
  onSelectedChange,
  previousLabel = 'Previous month',
  selected,
  today,
  weekdayLabels = WEEKDAYS,
  weekend = WEEKEND,
  weekStart = 1,
  ...props
}: CalendarProps) {
  const weeks = monthWeeks(month, weekStart);
  const [year = '', number = '1'] = month.split('-');
  const dots = events.filter(({ end, start }) => !end || end === start);
  const lines = events.filter(({ end, start }) => end && end > start);

  const label = (day: CalendarDay) => {
    const count = events.filter(({ end, start }) => day.key >= start && day.key <= (end ?? start));
    const date = `${day.day} ${monthLabels[Number(day.key.slice(5, 7)) - 1]}`;
    return count.length > 0 ? `${date}, ${eventsLabel(count.length)}` : date;
  };

  return (
    <View className={cn('bg-card', className)} {...props}>
      {onMonthChange ? (
        <View className="flex-row items-center justify-between px-2 pt-1">
          <MonthButton
            label={previousLabel}
            onPress={() => onMonthChange(addMonths(month, -1))}
            to="start"
          />
          <Text accessibilityLiveRegion="polite" variant="label">
            {`${monthLabels[Number(number) - 1]} ${year}`}
          </Text>
          <MonthButton
            label={nextLabel}
            onPress={() => onMonthChange(addMonths(month, 1))}
            to="end"
          />
        </View>
      ) : null}

      <View aria-hidden className="flex-row border-border border-y-[0.5px] py-2.5">
        {weeks[0]?.map(({ weekday }) => (
          <Text
            className={cn(
              'flex-1 text-center text-sm',
              weekend.includes(weekday) && 'text-muted-foreground opacity-60',
            )}
            key={weekday}
          >
            {weekdayLabels[weekday]}
          </Text>
        ))}
      </View>

      <View className="py-2">
        {weeks.map((week) => (
          <View className="h-[52px] flex-row" key={week[0]?.key}>
            {highlight ? <Band range={highlight} week={week} /> : null}
            <Lines events={lines} week={week} />
            {week.map((day) => (
              <Pressable
                accessibilityLabel={label(day)}
                accessibilityRole="button"
                accessibilityState={{ selected: day.key === selected }}
                className="flex-1 items-center active:opacity-60"
                disabled={!onSelectedChange}
                key={day.key}
                onPress={() => onSelectedChange?.(day.key)}
              >
                <View
                  className={cn(
                    'mt-[7px] h-[34px] w-[34px] items-center justify-center rounded-full',
                    day.key === selected && 'bg-primary shadow-button',
                  )}
                >
                  <Text
                    className={cn(
                      'text-[15px]',
                      !day.inMonth && 'text-muted-foreground opacity-60',
                      day.key === today && 'font-bold text-primary',
                      day.key === selected && 'text-primary-foreground opacity-100',
                    )}
                  >
                    {day.day}
                  </Text>
                </View>
                <Dots events={dots.filter(({ start }) => start === day.key)} />
              </Pressable>
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}

type MonthButtonProps = { label: string; onPress: () => void; to: 'start' | 'end' };

function MonthButton({ label, onPress, to }: MonthButtonProps) {
  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole="button"
      className="h-12 w-12 items-center justify-center active:opacity-60"
      onPress={onPress}
    >
      <ChevronIcon color="--color-muted-foreground" size={20} to={to} />
    </Pressable>
  );
}

function Dots({ events }: { events: CalendarItem[] }) {
  const shown = events.slice(0, MAX_DOTS);
  const colors = useThemeColors(shown.map(({ color }) => color ?? DEFAULT_COLOR));

  return (
    <View className="absolute top-[41px] flex-row gap-1">
      {shown.map((_, i) => (
        <View className="h-1.5 w-1.5 rounded-full" key={i} style={{ backgroundColor: colors[i] }} />
      ))}
    </View>
  );
}

const percent = (columns: number) => `${(columns * 100) / 7}%` as const;

/** Lines under the days of longer events. They run on to the edge if the event goes on next week. */
function Lines({ events, week }: { events: CalendarItem[]; week: CalendarDay[] }) {
  const rows = events.flatMap(({ color = DEFAULT_COLOR, end, start }) => {
    const part = end && rangeInWeek(week, { start, end });
    return part ? [{ ...part, color, key: `${start}-${end}-${color}` }] : [];
  });
  const colors = useThemeColors(rows.map(({ color }) => color));

  return rows.map(({ ends, from, key, starts, to }, i) => {
    // Lines that share a day lie next to each other instead of on top of each other.
    const lane = rows.slice(0, i).filter((row) => row.from <= to && row.to >= from).length;
    return (
      <View
        className="absolute h-1"
        key={key}
        pointerEvents="none"
        style={{
          start: percent(from),
          end: percent(6 - to),
          top: 42 + lane * 5,
          paddingStart: starts ? 10 : 0,
          paddingEnd: ends ? 10 : 0,
        }}
      >
        <View
          className={cn('h-1', starts && 'rounded-s-full', ends && 'rounded-e-full')}
          style={{ backgroundColor: colors[i] }}
        />
      </View>
    );
  });
}

function Band({ range, week }: { range: DayRange; week: CalendarDay[] }) {
  const part = rangeInWeek(week, range);
  if (!part) return null;

  return (
    <View
      className={cn(
        'absolute top-[7px] h-[34px] bg-accent dark:bg-white/5',
        part.starts && 'rounded-s-full',
        part.ends && 'rounded-e-full',
      )}
      pointerEvents="none"
      style={{
        start: percent(part.from + (part.starts ? 0.1 : 0)),
        end: percent(6 - part.to + (part.ends ? 0.1 : 0)),
      }}
    />
  );
}
