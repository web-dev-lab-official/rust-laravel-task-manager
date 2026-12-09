
import { Head, router, useForm } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';

// --------------------------------------------------
// Types
// --------------------------------------------------

type Priority = 'low' | 'medium' | 'high';
type Status = 'pending' | 'completed';
type Filter = 'all' | Status;

interface Task {
    id: number;
    title: string;
    description: string | null;
    priority: Priority;
    status: Status;
    created_at: string;
    updated_at: string;
}

interface Props {
    tasks: Task[];
}

interface TaskForm {
    title: string;
    description: string | null;
    priority: Priority;
}

// --------------------------------------------------
// Constants
// --------------------------------------------------

const emptyForm: TaskForm = {
    title: '',
    description: null,
    priority: 'medium',
};

// --------------------------------------------------
// Main page
// --------------------------------------------------

export default function Index({ tasks }: Props) {
    const [filter, setFilter] = useState<Filter>('all');
    const [search, setSearch] = useState('');
    const [modalOpen, setModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState<Task | null>(null);
    const [toast, setToast] = useState('');
    const [generalError, setGeneralError] = useState('');
    const [workingTaskId, setWorkingTaskId] = useState<number | null>(null);

    const form = useForm<TaskForm>(emptyForm);

    const {
        data,
        setData,
        post,
        put,
        processing,
        errors,
        reset,
        clearErrors,
    } = form;

    // --------------------------------------------------
    // Computed values
    // --------------------------------------------------

    const completedCount = tasks.filter(
        (task) => task.status === 'completed',
    ).length;

    const pendingCount = tasks.length - completedCount;

    const filteredTasks = useMemo(() => {
        const query = search.trim().toLowerCase();

        return tasks.filter((task) => {
            const matchesFilter =
                filter === 'all' || task.status === filter;

            const matchesSearch =
                task.title.toLowerCase().includes(query) ||
                (task.description ?? '').toLowerCase().includes(query);

            return matchesFilter && matchesSearch;
        });
    }, [tasks, filter, search]);

    // --------------------------------------------------
    // Modal
    // --------------------------------------------------

    function openCreateModal() {
        setEditingTask(null);
        reset();
        clearErrors();
        setGeneralError('');
        setModalOpen(true);
    }

    function openEditModal(task: Task) {
        setEditingTask(task);
        clearErrors();
        setGeneralError('');

        setData({
            title: task.title,
            description: task.description,
            priority: task.priority,
        });

        setModalOpen(true);
    }

    function closeModal() {
        if (processing) return;

        setModalOpen(false);
        setEditingTask(null);
        reset();
        clearErrors();
        setGeneralError('');
    }

    // --------------------------------------------------
    // Create / Update
    // --------------------------------------------------

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        clearErrors();
        setGeneralError('');

        const options = {
            preserveScroll: true,
            onSuccess: () => {
                setModalOpen(false);
                setEditingTask(null);
                reset();
                setToast(
                    editingTask
                        ? 'Task updated successfully.'
                        : 'Task created successfully.',
                );
            },
            onError: () => {
                setGeneralError(
                    'Please correct the errors below and try again.',
                );
            },
            onFinish: () => {
                // Inertia finishes the request.
            },
        };

        if (editingTask) {
            put(`/tasks/${editingTask.id}`, options);
        } else {
            post('/tasks', options);
        }
    }

    // --------------------------------------------------
    // Complete / Reopen
    // --------------------------------------------------

    function toggleStatus(task: Task) {
        setWorkingTaskId(task.id);
        setGeneralError('');

        const nextStatus: Status =
            task.status === 'completed' ? 'pending' : 'completed';

        router.patch(
            `/tasks/${task.id}/status`,
            { status: nextStatus },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setToast(
                        nextStatus === 'completed'
                            ? 'Task completed!'
                            : 'Task reopened.',
                    );
                },
                onError: () => {
                    setGeneralError(
                        'Unable to update the task status. Please try again.',
                    );
                },
                onFinish: () => {
                    setWorkingTaskId(null);
                },
            },
        );
    }

    // --------------------------------------------------
    // Delete
    // --------------------------------------------------

    function deleteTask(task: Task) {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${task.title}"?`,
        );

        if (!confirmed) return;

        setWorkingTaskId(task.id);
        setGeneralError('');

        router.delete(`/tasks/${task.id}`, {
            preserveScroll: true,
            onSuccess: () => {
                setToast('Task deleted successfully.');
            },
            onError: () => {
                setGeneralError(
                    'Unable to delete this task. Please try again.',
                );
            },
            onFinish: () => {
                setWorkingTaskId(null);
            },
        });
    }

    // --------------------------------------------------
    // UI
    // --------------------------------------------------

    return (
        <>
            <Head title="My Tasks | Task Manager" />

            <main className="min-h-screen bg-slate-50 text-slate-900">
                <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">

                    {/* Header */}
                    <header className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                        <div>
                            <div className="mb-2 flex items-center gap-2">
                                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-lg font-bold text-white">
                                    T
                                </span>

                                <span className="text-sm font-bold tracking-wide text-slate-500">
                                    TASK MANAGER
                                </span>
                            </div>

                            <h1 className="text-3xl font-bold tracking-tight">
                                My Tasks
                            </h1>

                            <p className="mt-1 text-sm text-slate-500">
                                Organize your work and get things done.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={openCreateModal}
                            className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
                        >
                            + Create new task
                        </button>
                    </header>

                    {/* Toast */}
                    {toast && (
                        <div
                            role="status"
                            className="mb-5 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
                        >
                            {toast}

                            <button
                                type="button"
                                onClick={() => setToast('')}
                                aria-label="Dismiss notification"
                            >
                                ×
                            </button>
                        </div>
                    )}

                    {/* General error */}
                    {generalError && !modalOpen && (
                        <div
                            role="alert"
                            className="mb-5 flex items-center justify-between rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
                        >
                            {generalError}

                            <button
                                type="button"
                                onClick={() => setGeneralError('')}
                            >
                                ×
                            </button>
                        </div>
                    )}

                    {/* Summary */}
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

                    {/* Tasks */}
                    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <div className="border-b border-slate-100 p-5 sm:p-6">
                            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                                <div>
                                    <h2 className="text-lg font-bold">
                                        Your tasks
                                    </h2>

                                    <p className="mt-1 text-sm text-slate-500">
                                        {filteredTasks.length} tasks found
                                    </p>
                                </div>

                                <input
                                    type="search"
                                    value={search}
                                    onChange={(event) =>
                                        setSearch(event.target.value)
                                    }
                                    placeholder="Search tasks..."
                                    aria-label="Search tasks"
                                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 sm:max-w-xs"
                                />
                            </div>

                            <div className="mt-5 flex flex-wrap gap-2">
                                {(['all', 'pending', 'completed'] as Filter[]).map(
                                    (item) => (
                                        <button
                                            type="button"
                                            key={item}
                                            onClick={() => setFilter(item)}
                                            className={`rounded-lg px-4 py-2 text-sm font-semibold capitalize transition ${
                                                filter === item
                                                    ? 'bg-indigo-600 text-white'
                                                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                            }`}
                                        >
                                            {item}
                                        </button>
                                    ),
                                )}
                            </div>
                        </div>

                        <div className="divide-y divide-slate-100">
                            {filteredTasks.length === 0 ? (
                                <div className="px-6 py-16 text-center">
                                    <div className="mb-4 text-4xl">✓</div>

                                    <h3 className="font-semibold">
                                        No tasks found
                                    </h3>

                                    <p className="mt-2 text-sm text-slate-500">
                                        {search
                                            ? 'Try a different search term.'
                                            : 'Create a task to get started.'}
                                    </p>
                                </div>
                            ) : (
                                filteredTasks.map((task) => {
                                    const busy = workingTaskId === task.id;

                                    return (
                                        <article
                                            key={task.id}
                                            className="flex flex-col gap-4 p-5 transition hover:bg-slate-50/70 sm:flex-row sm:items-center sm:justify-between sm:px-6"
                                        >
                                            <div className="flex min-w-0 items-start gap-4">
                                                <button
                                                    type="button"
                                                    disabled={busy}
                                                    onClick={() =>
                                                        toggleStatus(task)
                                                    }
                                                    aria-label={
                                                        task.status === 'completed'
                                                            ? 'Reopen task'
                                                            : 'Complete task'
                                                    }
                                                    className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition ${
                                                        task.status === 'completed'
                                                            ? 'border-emerald-500 bg-emerald-500 text-white'
                                                            : 'border-slate-300 hover:border-indigo-500'
                                                    }`}
                                                >
                                                    {task.status === 'completed' && '✓'}
                                                </button>

                                                <div className="min-w-0">
                                                    <h3
                                                        className={`font-semibold ${
                                                            task.status === 'completed'
                                                                ? 'text-slate-400 line-through'
                                                                : 'text-slate-800'
                                                        }`}
                                                    >
                                                        {task.title}
                                                    </h3>

                                                    {task.description && (
                                                        <p className="mt-1 line-clamp-2 text-sm text-slate-500">
                                                            {task.description}
                                                        </p>
                                                    )}

                                                    <div className="mt-3 flex flex-wrap items-center gap-2">
                                                        <PriorityBadge
                                                            priority={task.priority}
                                                        />

                                                        <span
                                                            className={`text-xs font-medium ${
                                                                task.status === 'completed'
                                                                    ? 'text-emerald-600'
                                                                    : 'text-amber-600'
                                                            }`}
                                                        >
                                                            {task.status}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex shrink-0 items-center gap-2 pl-9 sm:pl-0">
                                                <button
                                                    type="button"
                                                    disabled={busy}
                                                    onClick={() =>
                                                        openEditModal(task)
                                                    }
                                                    className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 disabled:opacity-50"
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    type="button"
                                                    disabled={busy}
                                                    onClick={() =>
                                                        deleteTask(task)
                                                    }
                                                    className="rounded-lg border border-rose-100 px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 disabled:opacity-50"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </article>
                                    );
                                })
                            )}
                        </div>
                    </section>

                    <footer className="py-8 text-center text-xs text-slate-400">
                        Built with Laravel Rust, React and Inertia.
                    </footer>
                </div>
            </main>

            {/* Create / Edit modal */}
            {modalOpen && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) {
                            closeModal();
                        }
                    }}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="task-modal-title"
                        className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"
                    >
                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <h2
                                    id="task-modal-title"
                                    className="text-xl font-bold"
                                >
                                    {editingTask ? 'Edit task' : 'Create task'}
                                </h2>

                                <p className="mt-1 text-sm text-slate-500">
                                    Add the details for your task.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={closeModal}
                                disabled={processing}
                                className="text-2xl text-slate-400 hover:text-slate-700"
                                aria-label="Close modal"
                            >
                                ×
                            </button>
                        </div>

                        {generalError && (
                            <div
                                role="alert"
                                className="mb-4 rounded-lg bg-rose-50 px-4 py-3 text-sm text-rose-700"
                            >
                                {generalError}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label
                                    htmlFor="title"
                                    className="mb-2 block text-sm font-semibold"
                                >
                                    Task title
                                </label>

                                <input
                                    id="title"
                                    required
                                    maxLength={255}
                                    autoFocus
                                    value={data.title}
                                    onChange={(event) =>
                                        setData('title', event.target.value)
                                    }
                                    placeholder="What needs to be done?"
                                    aria-invalid={Boolean(errors.title)}
                                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                                />

                                {errors.title && (
                                    <p className="mt-1 text-sm text-rose-600">
                                        {errors.title}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="description"
                                    className="mb-2 block text-sm font-semibold"
                                >
                                    Description
                                    <span className="ml-2 font-normal text-slate-400">
                                        (Optional)
                                    </span>
                                </label>

                                <textarea
                                    id="description"
                                    rows={4}
                                    maxLength={5000}
                                    value={data.description ?? ''}
                                    onChange={(event) =>
                                        setData(
                                            'description',
                                            event.target.value || null,
                                        )
                                    }
                                    placeholder="Add more details..."
                                    aria-invalid={Boolean(errors.description)}
                                    className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                                />

                                {errors.description && (
                                    <p className="mt-1 text-sm text-rose-600">
                                        {errors.description}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="priority"
                                    className="mb-2 block text-sm font-semibold"
                                >
                                    Priority
                                </label>

                                <select
                                    id="priority"
                                    value={data.priority}
                                    onChange={(event) =>
                                        setData(
                                            'priority',
                                            event.target.value as Priority,
                                        )
                                    }
                                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                                >
                                    <option value="low">Low</option>
                                    <option value="medium">Medium</option>
                                    <option value="high">High</option>
                                </select>

                                {errors.priority && (
                                    <p className="mt-1 text-sm text-rose-600">
                                        {errors.priority}
                                    </p>
                                )}
                            </div>

                            <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    disabled={processing}
                                    className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={processing || !data.title.trim()}
                                    className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {processing
                                        ? 'Saving...'
                                        : editingTask
                                          ? 'Save changes'
                                          : 'Create task'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}

// --------------------------------------------------
// Priority badge
// --------------------------------------------------

function PriorityBadge({ priority }: { priority: Priority }) {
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

// --------------------------------------------------
// Summary card
// --------------------------------------------------

function SummaryCard({
    label,
    value,
    color,
}: {
    label: string;
    value: number;
    color: 'indigo' | 'amber' | 'emerald';
}) {
    const colors = {
        indigo: 'bg-indigo-50 text-indigo-600',
        amber: 'bg-amber-50 text-amber-600',
        emerald: 'bg-emerald-50 text-emerald-600',
    };

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div
                className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl text-lg font-bold ${colors[color]}`}
            >
                {color === 'indigo'
                    ? '▦'
                    : color === 'amber'
                      ? '◷'
                      : '✓'}
            </div>

            <p className="text-sm font-medium text-slate-500">{label}</p>
            <p className="mt-1 text-3xl font-bold">{value}</p>
        </div>
    );
}
