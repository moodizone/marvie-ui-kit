import { fireEvent, render, screen } from '@testing-library/react-native';
import { useState } from 'react';

import { OtpInput, toDigits } from '@/components/ui/otp-input';

function Controlled({ onComplete }: { onComplete: (code: string) => void }) {
  const [code, setCode] = useState('');
  return <OtpInput onChangeText={setCode} onComplete={onComplete} value={code} />;
}

const type = (text: string) =>
  fireEvent.changeText(screen.getByLabelText('Verification code'), text);

describe('toDigits', () => {
  it.each([
    ['0349', '0349'],
    ['03 49', '0349'],
    ['Your code is 0349', '0349'],
    ['۰۳۴۹', '0349'],
    ['٠٣٤٩', '0349'],
    ['abc', ''],
  ])('reads %s as "%s"', (text, digits) => {
    expect(toDigits(text)).toBe(digits);
  });
});

describe('OtpInput', () => {
  it('reports the code once, when the last digit is typed', async () => {
    const onComplete = jest.fn();
    await render(<Controlled onComplete={onComplete} />);

    await type('034');
    expect(onComplete).not.toHaveBeenCalled();

    await type('0349');
    await type('03491'); // a fifth digit is ignored
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(onComplete).toHaveBeenCalledWith('0349');
  });

  it('accepts a whole message pasted at once', async () => {
    const onComplete = jest.fn();
    await render(<Controlled onComplete={onComplete} />);

    await type('Your code is 0349.');

    expect(onComplete).toHaveBeenCalledWith('0349');
    expect(screen.getByLabelText('Verification code').props.value).toBe('0349');
  });

  it('reads out the code once, not digit by digit', async () => {
    await render(<OtpInput onChangeText={() => {}} value="12" />);

    expect(screen.queryByText('1')).toBeNull();
    expect(screen.getByText('1', { includeHiddenElements: true })).toBeOnTheScreen();
  });

  it('announces an error', async () => {
    await render(<OtpInput error="Wrong code." onChangeText={() => {}} value="0000" />);

    expect(screen.getByText('Wrong code.').props.accessibilityLiveRegion).toBe('polite');
  });
});
