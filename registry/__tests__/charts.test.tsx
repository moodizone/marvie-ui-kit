import { fireEvent, render, screen } from '@testing-library/react-native';

import { Bars } from '@/components/charts/bars';
import { ChartCard } from '@/components/charts/chart-card';
import { DivergingBars } from '@/components/charts/diverging-bars';
import { DonutChart } from '@/components/charts/donut-chart';
import { Gauge } from '@/components/charts/gauge';
import { Legend } from '@/components/charts/legend';
import { LineChart } from '@/components/charts/line-chart';
import { ProgressStat } from '@/components/charts/progress-stat';
import { PyramidChart } from '@/components/charts/pyramid-chart';
import { RangeBars } from '@/components/charts/range-bars';
import { StackedBars } from '@/components/charts/stacked-bars';
import { HeartIcon } from '@/components/ui/icons';
import { areaPath, chartColor, createAxis, formatTick, linePath, toPoints } from '@/lib/chart';

const layout = (width: number) =>
  fireEvent(screen.getByTestId('chart-plot'), 'layout', { nativeEvent: { layout: { width } } });

describe('createAxis', () => {
  it('goes from 0 to a round number', () => {
    const { ticks, y } = createAxis([1300, 7300], 100);

    expect(ticks).toEqual([0, 2000, 4000, 6000, 8000]);
    expect(y(0)).toBe(100);
    expect(y(8000)).toBe(0);
  });

  it('includes negative values', () => {
    const { ticks } = createAxis([-40, 60], 100);
    expect(ticks[0]).toBeLessThanOrEqual(-40);
  });

  it.each([[[]], [[0, 0]], [[Number.NaN]]])('copes with %j', (values) => {
    const { ticks, y } = createAxis(values, 100);
    expect(y(0)).toBe(100);
    expect(ticks.every(Number.isFinite)).toBe(true);
  });
});

test.each([
  [0, '0'],
  [950, '950'],
  [1500, '1.5k'],
  [8000, '8k'],
  [2_500_000, '2.5M'],
  [-3000, '-3k'],
])('formatTick(%d) is %s', (value, text) => {
  expect(formatTick(value)).toBe(text);
});

test('points spread over the full width', () => {
  const axis = createAxis([0, 10], 100);
  expect(toPoints([0, 5, 10], 200, axis).map(({ x }) => x)).toEqual([0, 100, 200]);
  expect(toPoints([5], 200, axis)).toHaveLength(1);
});

test('axis numbers have no rounding errors', () => {
  expect(createAxis([0.3, 0.7], 100).ticks).toEqual([0, 0.2, 0.4, 0.6, 0.8]);
});

test('the line goes through every point and never past them', () => {
  const points = [
    { x: 0, y: 50 },
    { x: 10, y: 10 },
    { x: 20, y: 10 },
    { x: 30, y: 90 },
  ];
  const path = linePath(points);
  const numbers = [...path.matchAll(/-?[\d.]+ (-?[\d.]+)/g)].map((match) => Number(match[1]));

  expect(path.startsWith('M0 50C')).toBe(true);
  expect(path.endsWith('30 90')).toBe(true);
  expect(Math.min(...numbers)).toBe(10);
  expect(Math.max(...numbers)).toBe(90);
});

test('paths of nothing are empty', () => {
  expect(linePath([])).toBe('');
  expect(areaPath([], 10)).toBe('');
});

test('chart colours start over after the last one', () => {
  expect(chartColor(5)).toBe(chartColor(0));
});

test('donut chart: shares of all values together, or of a total', async () => {
  const data = [
    { label: 'Fruit', value: 1 },
    { label: 'Bread', value: 3 },
  ];
  const { rerender } = await render(<DonutChart data={data} />);
  expect(screen.getByRole('image', { name: 'Fruit 25%, Bread 75%' })).toBeOnTheScreen();

  await rerender(<DonutChart data={data} total={10} />);
  expect(screen.getByRole('image', { name: 'Fruit 10%, Bread 30%' })).toBeOnTheScreen();

  await rerender(<DonutChart data={[{ label: 'Fruit', value: 0 }]} />);
  expect(screen.getByRole('image', { name: 'Fruit 0%' })).toBeOnTheScreen();
});

test.each([
  [45, 45],
  [-10, 0],
  [180, 100],
  [Number.NaN, 0],
])('gauge at %d shows %d%%', async (value, shown) => {
  await render(<Gauge label="Goal" value={value} />);

  expect(screen.getByText(`${shown}%`)).toBeOnTheScreen();
  expect(screen.getByRole('progressbar', { name: 'Goal' })).toHaveAccessibilityValue({
    now: shown,
  });
});

test('progress stat is read as one sentence', async () => {
  await render(<ProgressStat icon={HeartIcon} title="Running" value={70} valueLabel="7 / 10 km" />);
  expect(screen.getByLabelText('Running, 7 / 10 km')).toBeOnTheScreen();
});

test('chart card shows a title and a legend', async () => {
  await render(
    <ChartCard legend={<Legend items={[{ label: 'Fruit', value: '5' }]} />} title="Food" />,
  );
  expect(screen.getByRole('header', { name: 'Food' })).toBeOnTheScreen();
  expect(screen.getByText('Fruit')).toBeOnTheScreen();
  expect(screen.getByText('5')).toBeOnTheScreen();
});

describe('LineChart', () => {
  const series = [
    { label: 'Walking', data: [10, 80] },
    { label: 'Cycling', data: [90, 20] },
  ];

  it('shows the value you touch, from the line closest to the finger', async () => {
    const onSelect = jest.fn();
    await render(
      <LineChart height={100} labels={['Mon', 'Tue']} onSelect={onSelect} series={series} />,
    );
    await layout(300);
    const monday = screen.getByRole('button', { name: 'Mon, Walking 10, Cycling 90' });

    await fireEvent.press(monday, { nativeEvent: { locationY: 5 } });
    expect(onSelect).toHaveBeenLastCalledWith({ series: 1, index: 0 });
    expect(monday).toBeSelected();

    await fireEvent.press(monday, { nativeEvent: { locationY: 95 } });
    expect(onSelect).toHaveBeenLastCalledWith({ series: 0, index: 0 });
  });

  it('does not break without values', async () => {
    await render(<LineChart area grid series={[{ label: 'Walking', data: [] }]} />);
    await layout(300);
    expect(screen.queryByRole('button')).toBeNull();
  });
});

test('stacked bars are pictures, or buttons with onSelect', async () => {
  const data = [{ label: '17', detail: 'Mon', values: [3, 1] }];
  const name = 'Mon 17, Walking 3, Running 1';
  const names = ['Walking', 'Running'];
  const onSelect = jest.fn();
  const { rerender } = await render(<StackedBars data={data} names={names} />);
  expect(screen.getByRole('image', { name })).toBeOnTheScreen();

  await rerender(<StackedBars data={data} names={names} onSelect={onSelect} />);
  await fireEvent.press(screen.getByRole('button', { name }));
  expect(onSelect).toHaveBeenCalledWith(0);
});

test('the other charts describe themselves to screen readers', async () => {
  await render(
    <>
      <Bars data={[{ label: '1', value: 4 }, { value: 0 }]} />
      <RangeBars data={[{ from: 1000, label: 'May', to: 3500 }]} />
      <DivergingBars
        data={[
          { down: 2, label: '9 AM', up: 1 },
          { down: 9, muted: true, up: 9 },
        ]}
        names={{ up: 'in', down: 'out' }}
      />
      <PyramidChart data={[{ icon: '🍞', label: 'Grains', value: '42%' }]} />
    </>,
  );

  for (const name of ['1: 4, 0', 'May 1k – 3.5k', '9 AM in 1 out 2', 'Grains 42%']) {
    expect(screen.getByRole('image', { name })).toBeOnTheScreen();
  }
});

test('charts without data do not break', async () => {
  await render(
    <>
      <Bars data={[]} />
      <RangeBars data={[]} />
      <DivergingBars data={[]} />
      <StackedBars data={[]} />
      <DonutChart data={[]} />
    </>,
  );
});
