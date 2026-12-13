import { EmptyGlass, EmptyState } from '@/components/common/States';

export default function NotFoundPage() {
  return (
    <EmptyState
      icon={<EmptyGlass tone="#FF4D6D" />}
      title="This page went flat"
      message="We couldn’t find what you were looking for. Let’s get you back to something fizzy."
      actionLabel="Back to home"
      actionTo="/"
    />
  );
}
