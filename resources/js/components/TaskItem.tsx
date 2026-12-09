
import type { Task } from '../types/task';
import PriorityBadge from './PriorityBadge';

interface Props {
    task: Task;
    busy: boolean;
    onToggleStatus: (task: Task) => void;
    onEdit: (task: Task) => void;
    onDelete: (task: Task) => void;
}

export default function TaskItem({
    task,
    busy,
    onToggleStatus,
    onEdit,
    onDelete,
}: Props) {
    const completed = task.status === 'completed';

    return (
        <article className="flex flex-col gap-4 p-5 transition hover:bg-slate-50/70 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex min-w-0 items-start gap-4">
                {/* Complete or reopen the task. */}
                <button
                    type="button"
                    disabled={busy}
                    onClick={() => onToggleStatus(task)}
                    aria-label={completed ? 'Reopen task' : 'Complete task'}
                    className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition ${
                        completed
                            ? 'border-emerald-500 bg-emerald-500 text-white'
                            : 'border-slate-300 hover:border-indigo-500'
                    }`}
                >
                    {completed && '✓'}
                </button>

                <div className="min-w-0">
                    {/* Show the task title. */}
                    <h3
                        className={`font-semibold ${
                            completed
                                ? 'text-slate-400 line-through'
                                : 'text-slate-800'
                        }`}
                    >
                        {task.title}
                    </h3>

                    {/* Show the description if it exists. */}
                    {task.description && (
                        <p className="mt-1 line-clamp-2 text-sm text-slate-500">
                            {task.description}
                        </p>
                    )}

                    {/* Show priority and status. */}
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                        <PriorityBadge priority={task.priority} />

                        <span
                            className={`text-xs font-medium ${
                                completed
                                    ? 'text-emerald-600'
                                    : 'text-amber-600'
                            }`}
                        >
                            {task.status}
                        </span>
                    </div>
                </div>
            </div>

            {/* Task action buttons. */}
            <div className="flex shrink-0 items-center gap-2 pl-9 sm:pl-0">
                <button
                    type="button"
                    disabled={busy}
                    onClick={() => onEdit(task)}
                    className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 disabled:opacity-50"
                >
                    Edit
                </button>

                <button
                    type="button"
                    disabled={busy}
                    onClick={() => onDelete(task)}
                    className="rounded-lg border border-rose-100 px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 disabled:opacity-50"
                >
                    Delete
                </button>
            </div>
        </article>
    );
}
