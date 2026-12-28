import { fireEvent, render, screen } from '@testing-library/react-native';
import { type ComponentRef, createRef } from 'react';
import type { TextInput } from 'react-native';

import { Field } from '@/components/ui/field';

describe('Field', () => {
  it('is named by its label and reports typing', async () => {
    const onChangeText = jest.fn();
    await render(<Field label="Your full name" onChangeText={onChangeText} />);

    await fireEvent.changeText(screen.getByLabelText('Your full name'), 'Alice');

    expect(onChangeText).toHaveBeenCalledWith('Alice');
    expect(screen.getByPlaceholderText('Your full name')).toBeOnTheScreen();
  });

  it('shows and hides a password', async () => {
    await render(<Field label="Password" secureTextEntry value="secret" />);
    expect(screen.getByLabelText('Password').props.secureTextEntry).toBe(true);

    await fireEvent.press(screen.getByRole('button', { name: 'Show password' }));
    expect(screen.getByLabelText('Password').props.secureTextEntry).toBe(false);

    await fireEvent.press(screen.getByRole('button', { name: 'Hide password' }));
    expect(screen.getByLabelText('Password').props.secureTextEntry).toBe(true);
  });

  it('announces an error', async () => {
    await render(<Field error="Too short." label="Password" />);

    expect(screen.getByText('Too short.').props.accessibilityLiveRegion).toBe('polite');
    expect(screen.getByLabelText('Password').props.accessibilityHint).toBe('Too short.');
  });

  it('gives form libraries the input, so they can focus it', async () => {
    const ref = createRef<ComponentRef<typeof TextInput>>();
    await render(<Field label="Name" ref={ref} />);

    expect(ref.current?.focus).toEqual(expect.any(Function));
  });
});
