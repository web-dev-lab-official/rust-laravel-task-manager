
import { useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

import type { Task, TaskFormData } from '../types/task';
import { emptyTaskForm } from '../types/task';

interface Props {
    task: Task | null;
    generalError: string;
    onClose: () => void;
    onSuccess: (message: string) => void;
    onError: (message: string) => void;
}

export default function TaskFormModal({
    task,
    generalError,
    onClose,
    onSuccess,
    onError,
}: Props) {
    // Use the selected task's data when editing.
    // Otherwise, start with an empty form.
    const form = useForm<TaskFormData>(
        task
            ? {
                  title: task.title,
                  description: task.description,
                  priority: task.priority,
              }
            : emptyTaskForm,
    );

    const {
        data,
        setData,
        post,
        put,
        processing,
        errors,
        clearErrors,
    } = form;

    // Handle both create and update submissions.
    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        clearErrors();

        // Run this function after a successful request.
        const options = {
            preserveScroll: true,
            onSuccess: () => {
                onSuccess(
                    task
                        ? 'Task updated successfully.'
                        : 'Task created successfully.',
                );
            },
            onError: () => {
                onError('Please correct the errors below and try again.');
            },
        };

        // Update an existing task or create a new one.
        if (task) {
            put(`/tasks/${task.id}`, options);
        } else {
            post('/tasks', options);
        }
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
            onMouseDown={(event) => {
                // Close the modal when clicking outside its content.
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="task-modal-title"
                className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"
            >
                {/* Modal heading. */}
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h2
                            id="task-modal-title"
                            className="text-xl font-bold"
                        >
                            {task ? 'Edit task' : 'Create task'}
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Add the details for your task.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={processing}
                        className="text-2xl text-slate-400 hover:text-slate-700"
                        aria-label="Close modal"
                    >
                        ×
                    </button>
                </div>

                {/* General error message. */}
                {generalError && (
                    <div
                        role="alert"
                        className="mb-4 rounded-lg bg-rose-50 px-4 py-3 text-sm text-rose-700"
                    >
                        {generalError}
                    </div>
                )}

                {/* Task form. */}
                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Task title. */}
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

                    {/* Optional description. */}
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

                    {/* Task priority. */}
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
                                    event.target.value as TaskFormData['priority'],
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

                    {/* Form buttons. */}
                    <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
                        <button
                            type="button"
                            onClick={onClose}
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
                                : task
                                  ? 'Save changes'
                                  : 'Create task'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
