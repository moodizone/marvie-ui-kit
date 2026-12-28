import { Button } from '@/components/ui/button';
import { ArrowIcon } from '@/components/ui/icons';

export function ButtonDemo() {
  return (
    <>
      <Button endIcon={<ArrowIcon color="--color-primary-foreground" />}>Next</Button>
      <Button variant="secondary">Create an account</Button>
      <Button variant="ghost">Forgot password?</Button>
      <Button size="sm">Small</Button>
      <Button disabled>Disabled</Button>
    </>
  );
}
