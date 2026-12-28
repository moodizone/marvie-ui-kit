import { render, screen } from '@testing-library/react-native';

import { Text, TextClassContext } from '@/components/ui/text';

describe('Text', () => {
  it.each(['display', 'title'] as const)('announces %s as a heading', async (variant) => {
    await render(<Text variant={variant}>Hello</Text>);

    expect(screen.getByRole('header', { name: 'Hello' })).toBeOnTheScreen();
  });

  it('takes class names from around it, and its own win', async () => {
    await render(
      <TextClassContext value="text-white font-bold">
        <Text className="text-primary">Hello</Text>
      </TextClassContext>,
    );

    const classes = screen.getByText('Hello').props.className.split(' ');
    expect(classes).toEqual(expect.arrayContaining(['text-primary', 'font-bold', 'text-base']));
    expect(classes).not.toContain('text-white');
    expect(classes).not.toContain('text-foreground');
  });
});
