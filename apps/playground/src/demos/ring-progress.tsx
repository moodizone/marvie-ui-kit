import { useState } from 'react';

import { RingProgress } from '@/components/charts/ring-progress';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Text } from '@/components/ui/text';

export function RingProgressDemo() {
  const [value, setValue] = useState(65);

  return (
    <>
      <Card className="flex-row items-center gap-6">
        <RingProgress
          data={[
            { label: 'Steps', value },
            { label: 'Food', value: 50 },
            { label: 'Sleep', value: 33 },
          ]}
        />
        <RingProgress data={[{ label: 'Royal', value: 80, color: '--color-royal-300' }]}>
          <Text className="font-bold text-lg">80%</Text>
        </RingProgress>
      </Card>
      <Button
        onPress={() => setValue((current) => (current >= 100 ? 0 : current + 35))}
        size="sm"
        variant="secondary"
      >
        Change value
      </Button>
    </>
  );
}
