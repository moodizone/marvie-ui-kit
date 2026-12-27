import { useState } from 'react';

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
import { Example } from '@/components/demo-screen';
import { Button } from '@/components/ui/button';
import { type IconProps, UploadIcon } from '@/components/ui/icons';
import { Text } from '@/components/ui/text';

const MEALS = [
  { label: 'Vegetables', value: 50, color: '--color-chart-2' },
  { label: 'Protein', value: 8, color: '--color-chart-3' },
  { label: 'Fruit', value: 22, color: '--color-chart-1' },
];

export function DonutChartDemo() {
  return (
    <>
      <Example title="With a part that is left">
        <ChartCard
          layout="side"
          legend={<Legend items={MEALS.map(({ color, label }) => ({ color, label }))} />}
          title="Weekly progress"
        >
          <DonutChart data={MEALS} total={100}>
            <Text className="text-3xl">🥗</Text>
          </DonutChart>
        </ChartCard>
      </Example>
      <Example title="Closed">
        <DonutChart data={MEALS} />
      </Example>
    </>
  );
}

export function GaugeDemo() {
  const [value, setValue] = useState(45);
  const goal = Math.min(value + 26, 100);

  return (
    <>
      <ChartCard
        layout="side"
        legend={
          <Legend
            items={[
              { label: 'Done', color: '--color-chart-2' },
              { label: 'Goal', color: '--color-chart-3' },
            ]}
          />
        }
        title="Weekly progress"
      >
        <Gauge label="Weekly progress" target={goal} value={value} />
      </ChartCard>
      <Example title="With a track">
        <Gauge
          color="--color-royal-300"
          label="Storage"
          trackColor="--color-chart-track"
          value={value}
        />
      </Example>
      <Button
        onPress={() => setValue(value >= 100 ? 0 : Math.min(value + 20, 100))}
        size="sm"
        variant="secondary"
      >
        Change value
      </Button>
    </>
  );
}

const Up = (props: IconProps) => <UploadIcon {...props} />;

export function ProgressStatDemo() {
  return (
    <>
      <ProgressStat icon={Up} title="Weekly progress" tone="coral" value={15} />
      <ProgressStat icon={Up} title="Weekly progress" tone="sunglow" value={70} />
      <ProgressStat icon={Up} title="Running" value={70} valueLabel="7 / 10 km" />
    </>
  );
}

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const SAVED = [3100, 1650, 4865, 3650, 9500, 7400, 5600];
const dollars = (value: number) => `$ ${value}`;

export function LineChartDemo() {
  return (
    <>
      <Example title="Area with a grid. Touch the chart">
        <ChartCard bleed title="Statistics">
          <LineChart
            area
            className="ps-6"
            defaultSelected={{ series: 0, index: 2 }}
            formatValue={dollars}
            grid
            labels={DAYS}
            series={[{ label: 'Saved', data: SAVED }]}
          />
        </ChartCard>
      </Example>
      <Example title="Two lines">
        <ChartCard
          bleed
          legend={
            <Legend
              items={[
                { label: 'Walking', color: '--color-chart-3' },
                { label: 'Cycling', color: '--color-chart-2' },
              ]}
              variant="inline"
            />
          }
          title="Statistics"
        >
          <LineChart
            defaultSelected={{ series: 0, index: 3 }}
            height={110}
            labels={DAYS}
            series={[
              {
                label: 'Walking',
                data: [2600, 3600, 4000, 4865, 1900, 2300, 1500],
                color: '--color-chart-3',
              },
              {
                label: 'Cycling',
                data: [3900, 4700, 3200, 3700, 700, 1600, 2800],
                color: '--color-chart-2',
              },
            ]}
          />
        </ChartCard>
      </Example>
    </>
  );
}

const MONTH = [62, 78, 52, 20, 33, 46, 30, 21, 45, 46, 31, 20, 30];
const LAST_MONTH = [70, 90, 60, 49, 48, 54, 50, 50, 53, 52, 43, 52, 47];

export function BarsDemo() {
  return (
    <ChartCard title="Statistics">
      <Bars
        data={Array.from({ length: 19 }, (_, i) => ({
          value: MONTH[i] ?? 0,
          track: LAST_MONTH[i] ?? 10,
          label: [0, 6, 13].includes(i) ? String(i + 1) : undefined,
        }))}
      />
    </ChartCard>
  );
}

const WEEK = [
  [75, 30],
  [39, 30],
  [52, 30],
  [99, 30],
  [65, 30],
  [33, 30],
  [65, 30],
];

export function StackedBarsDemo() {
  const [day, setDay] = useState<number>();
  const data = WEEK.map((values, i) => ({
    values,
    label: String(17 + i),
    detail: DAYS[i],
  }));

  return (
    <>
      <ChartCard>
        <StackedBars data={data} max={145} names={['Walking', 'Running']} />
      </ChartCard>
      <Example title="As buttons">
        <ChartCard>
          <StackedBars
            data={data}
            max={145}
            names={['Walking', 'Running']}
            onSelect={(index) => setDay(index === day ? undefined : index)}
            selectedIndex={day}
          />
        </ChartCard>
      </Example>
    </>
  );
}

const RANGES = [
  [3400, 5600],
  [4500, 3200],
  [4400, 7300],
  [6300, 4800],
  [3900, 6100],
  [3900, 2900],
  [3000, 5400],
  [3500, 1800],
  [2300, 4500],
  [1900, 1300],
];

export function RangeBarsDemo() {
  return (
    <ChartCard bleed title="Statistics">
      <RangeBars
        className="ps-6"
        data={RANGES.map(([from = 0, to = 0], i) => ({ from, to, label: `Week ${i + 1}` }))}
      />
    </ChartCard>
  );
}

export function DivergingBarsDemo() {
  const muted = (up: number, down: number) => ({ up, down, muted: true });
  return (
    <ChartCard title="Statistics">
      <DivergingBars
        data={[
          muted(35, 42),
          muted(22, 24),
          muted(14, 16),
          muted(22, 0),
          muted(36, 28),
          muted(20, 22),
          { up: 5, down: 24, upColor: '--color-chart-2', downColor: '--color-chart-2' },
          { up: 16, down: 28, upColor: '--color-chart-1', downColor: '--color-chart-2' },
          { up: 26, down: 52, upColor: '--color-chart-3', downColor: '--color-chart-1' },
          { up: 21, down: 22, upColor: '--color-chart-1', downColor: '--color-chart-1' },
          { up: 15, down: 14, upColor: '--color-chart-2', downColor: '--color-chart-2' },
          { up: 12, down: 8, upColor: '--color-chart-2', downColor: '--color-chart-2' },
          { up: 35, down: 44, upColor: '--color-chart-3', downColor: '--color-chart-1' },
          muted(16, 18),
          muted(27, 26),
          muted(20, 0),
          muted(30, 35),
          muted(18, 20),
          muted(14, 14),
        ]}
        names={{ up: 'in', down: 'out' }}
      />
    </ChartCard>
  );
}

export function PyramidChartDemo() {
  return (
    <ChartCard title="Statistics">
      <PyramidChart
        data={[
          { label: 'Spices', value: '7%', icon: '🌶️' },
          { label: 'Vegetables', value: '13%', icon: '🥦' },
          { label: 'Fruit', value: '16%', icon: '🍇' },
          { label: 'Dairy', value: '22%', icon: '🧀' },
          { label: 'Grains', value: '42%', icon: '🍞' },
        ]}
      />
    </ChartCard>
  );
}
