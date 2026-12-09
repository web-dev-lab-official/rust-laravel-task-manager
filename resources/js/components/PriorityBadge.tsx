
import type { Priority } from '../types/task';

interface Props {
    priority: Priority;
}

export default function PriorityBadge({ priority }: Props) {
    const styles: Record<Priority, string> = {
        low: 'bg-slate-100 text-slate-600',
        medium: 'bg-blue-50 text-blue-700',
        high: 'bg-rose-50 text-rose-700',
    };

    return (
        <span
            className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${styles[priority]}`}
        >
            {priority}
        </span>
    );
}
