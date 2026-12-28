import { useState } from 'react';
import { View } from 'react-native';

import { Example } from '@/components/demo-screen';
import { Calendar } from '@/components/ui/calendar';
import { Card } from '@/components/ui/card';
import { Text } from '@/components/ui/text';
import { Waveform } from '@/components/ui/waveform';
import { WaveformTrimmer } from '@/components/ui/waveform-trimmer';

export function CalendarDemo() {
  const [month, setMonth] = useState('2026-08');
  const [selected, setSelected] = useState('2026-08-25');

  return (
    <>
      <View className="-mx-8">
        <Calendar
          events={[
            { start: '2026-08-01', color: '--color-coral-300' },
            { start: '2026-08-01', color: '--color-meadow-300' },
            { start: '2026-08-04', color: '--color-sunglow-300' },
            { start: '2026-08-12', end: '2026-08-13', color: '--color-meadow-300' },
            { start: '2026-08-15', end: '2026-08-18', color: '--color-coral-300' },
            { start: '2026-08-27', color: '--color-meadow-300' },
          ]}
          highlight={{ start: '2026-08-12', end: '2026-08-21' }}
          month={month}
          onMonthChange={setMonth}
          onSelectedChange={setSelected}
          selected={selected}
          today="2026-08-20"
        />
      </View>
      <Example title="Week from Saturday, weekend on Friday">
        <Calendar
          className="-mx-4 overflow-hidden rounded-card"
          month="2026-08"
          weekend={[5]}
          weekStart={6}
        />
      </Example>
    </>
  );
}

const SAMPLES = Array.from({ length: 120 }, (_, i) =>
  Math.max(0.05, Math.abs(Math.sin(i / 5) * Math.cos(i / 3.3)) ** 0.8),
);

export function WaveformDemo() {
  return (
    <Card>
      <Waveform progress={0.4} samples={SAMPLES} />
    </Card>
  );
}

export function WaveformTrimmerDemo() {
  const [range, setRange] = useState({ start: 85, end: 170 });
  const [last, setLast] = useState('');

  return (
    <>
      <WaveformTrimmer
        className="-mx-8"
        duration={260}
        onCrop={() => setLast('Crop')}
        onCut={() => setLast('Cut')}
        onRangeChange={setRange}
        position={210}
        range={range}
        samples={SAMPLES}
      />
      {last ? <Text className="text-center">{last}</Text> : null}
    </>
  );
}
