import { StatusBadge as SharedStatusBadge } from './admin-ui';

export function StatusBadge({ status }: { status: string }) {
  return <SharedStatusBadge status={status} />;
}
