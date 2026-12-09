
// This is the main frontend page of our Task Manager application.

import { Head, router } from '@inertiajs/react';
import { useMemo, useState } from 'react';

import type { Filter, Status, Task } from '../../types/task';

import TaskHeader from '../../components/TaskHeader';
import TaskSummary from '../../components/TaskSummary';
import TaskFilters from '../../components/TaskFilters';
import TaskList from '../../components/TaskList';
import TaskFormModal from '../../components/TaskFormModal';

interface Props {
    tasks: Task[];
}

export default function Index({ tasks }: Props) {
    // Store the selected filter and search text.
    const [filter, setFilter] = useState<Filter>('all');
    const [search, setSearch] = useState('');

    // Control the create/edit modal.
    const [modalOpen, setModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState<Task | null>(null);

    // Store success and error messages.
    const [toast, setToast] = useState('');
    const [generalError, setGeneralError] = useState('');

    // Store the ID of the task currently being updated or deleted.
    const [workingTaskId, setWorkingTaskId] = useState<number | null>(null);

    // Filter tasks by status and search text.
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

    // Open the modal for creating a new task.
    function openCreateModal() {
        setEditingTask(null);
        setGeneralError('');
        setModalOpen(true);
    }

    // Open the modal for editing an existing task.
    function openEditModal(task: Task) {
        setEditingTask(task);
        setGeneralError('');
        setModalOpen(true);
    }

    // Close the create/edit modal.
    function closeModal() {
        setModalOpen(false);
        setEditingTask(null);
        setGeneralError('');
    }

    // Handle successful form submission.
    function handleFormSuccess(message: string) {
        setModalOpen(false);
        setEditingTask(null);
        setGeneralError('');
        setToast(message);
    }

    // Handle form submission errors.
    function handleFormError(message: string) {
        setGeneralError(message);
    }

    // Complete or reopen a task.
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

    // Delete a task after user confirmation.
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

    return (
        <>
            {/* Browser page title. */}
            <Head title="My Tasks | Task Manager" />

            <main className="min-h-screen bg-slate-50 text-slate-900">
                <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">

                    {/* Page heading and create button. */}
                    <TaskHeader onCreate={openCreateModal} />

                    {/* Success message. */}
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

                    {/* General error message outside the modal. */}
                    {generalError && !modalOpen && (
                        <div
                            role="alert"
                            className="mb-5 flex items-center justify-between rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
                        >
                            {generalError}

                            <button
                                type="button"
                                onClick={() => setGeneralError('')}
                                aria-label="Dismiss error"
                            >
                                ×
                            </button>
                        </div>
                    )}

                    {/* Task statistics. */}
                    <TaskSummary tasks={tasks} />

                    {/* Task list section. */}
                    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                        {/* Search box and status filters. */}
                        <TaskFilters
                            filter={filter}
                            search={search}
                            resultCount={filteredTasks.length}
                            onFilterChange={setFilter}
                            onSearchChange={setSearch}
                        />

                        {/* Display all matching tasks. */}
                        <TaskList
                            tasks={filteredTasks}
                            search={search}
                            workingTaskId={workingTaskId}
                            onToggleStatus={toggleStatus}
                            onEdit={openEditModal}
                            onDelete={deleteTask}
                        />
                    </section>

                    {/* Page footer. */}
                    <footer className="py-8 text-center text-xs text-slate-400">
                        Built with Laravel Rust, React and Inertia.
                    </footer>
                </div>
            </main>

            {/* Create/edit modal. */}
            {modalOpen && (
                <TaskFormModal
                    task={editingTask}
                    generalError={generalError}
                    onClose={closeModal}
                    onSuccess={handleFormSuccess}
                    onError={handleFormError}
                />
            )}
        </>
    );
}
