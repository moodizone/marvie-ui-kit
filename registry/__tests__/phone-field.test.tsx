import { fireEvent, render, screen } from '@testing-library/react-native';

import { PhoneField } from '@/components/ui/phone-field';

describe('PhoneField', () => {
  it('opens the country list from the code button', async () => {
    const onCountryPress = jest.fn();
    await render(<PhoneField countryCode="+31" label="Phone" onCountryPress={onCountryPress} />);

    await fireEvent.press(screen.getByRole('button', { name: 'Country code, +31' }));

    expect(onCountryPress).toHaveBeenCalledTimes(1);
  });

  it('is plain text without a country list', async () => {
    await render(<PhoneField countryCode="+31" label="Phone" />);

    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.getByLabelText('Phone').props.inputMode).toBe('tel');
  });
});
