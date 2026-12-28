import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { Directed } from '@/components/demo-screen';
import { Button } from '@/components/ui/button';
import { ArrowIcon, UserIcon } from '@/components/ui/icons';
import { OtpInput } from '@/components/ui/otp-input';
import { Sheet } from '@/components/ui/sheet';
import { Text } from '@/components/ui/text';

export function SheetDemo() {
  const [open, setOpen] = useState<'bottom' | 'center' | null>(null);
  const [code, setCode] = useState('');

  return (
    <>
      <Button onPress={() => setOpen('bottom')}>Bottom, with a code</Button>
      <Button onPress={() => setOpen('center')} variant="secondary">
        Center
      </Button>

      <Sheet
        accessibilityLabel="Enter the code"
        header={
          code === '' ? (
            <Pressable
              accessibilityLabel="Paste 0349 from SMS"
              accessibilityRole="button"
              className="min-h-16 items-center justify-center active:opacity-70"
              onPress={() => setCode('0349')}
            >
              <Text
                className="text-muted-foreground uppercase tracking-wide dark:text-meadow-400"
                variant="caption"
              >
                Paste from SMS
              </Text>
              <Text className="text-muted-foreground dark:text-meadow-400" variant="label">
                0349
              </Text>
            </Pressable>
          ) : null
        }
        onOpenChange={() => setOpen(null)}
        open={open === 'bottom'}
      >
        <Directed>
          <View className="gap-6">
            <OtpInput onChangeText={setCode} value={code} />
            <Text className="text-muted-foreground">
              Please enter the 4-digit code we sent to your number.
            </Text>
            <Button
              disabled={code.length < 4}
              endIcon={<ArrowIcon color="--color-primary-foreground" />}
              onPress={() => {
                setOpen(null);
                setCode('');
              }}
            >
              Next
            </Button>
          </View>
        </Directed>
      </Sheet>

      <Sheet
        accessibilityLabel="Scanning"
        onOpenChange={() => setOpen(null)}
        open={open === 'center'}
        placement="center"
      >
        <UserIcon color="--color-cobalt-300" size={62} />
      </Sheet>
    </>
  );
}
