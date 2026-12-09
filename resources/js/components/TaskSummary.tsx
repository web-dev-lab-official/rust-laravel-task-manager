
import type { Task } from '../types/task';
import SummaryCard from './SummaryCard';

interface Props {
    tasks: Task[];
}

export default function TaskSummary({ tasks }: Props) {
    const completedCount = tasks.filter(
        (task) => task.status === 'completed',
    ).length;

    const pendingCount = tasks.length - completedCount;

    return (
        <section className="mb-8 grid gap-4 sm:grid-cols-3">
            <SummaryCard
                label="Total tasks"
                value={tasks.length}
                color="indigo"
            />

            <SummaryCard
                label="Pending tasks"
                value={pendingCount}
                color="amber"
            />

            <SummaryCard
                label="Completed tasks"
                value={completedCount}
                color="emerald"
            />
        </section>
    );
}
