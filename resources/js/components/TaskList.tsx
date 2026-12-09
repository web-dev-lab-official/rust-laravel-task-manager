
import type { Task } from '../types/task';
import TaskItem from './TaskItem';

interface Props {
    tasks: Task[];
    search: string;
    workingTaskId: number | null;
    onToggleStatus: (task: Task) => void;
    onEdit: (task: Task) => void;
    onDelete: (task: Task) => void;
}

export default function TaskList({
    tasks,
    search,
    workingTaskId,
    onToggleStatus,
    onEdit,
    onDelete,
}: Props) {
    return (
        <div className="divide-y divide-slate-100">
            {tasks.length === 0 ? (
                // Show a message when no tasks match.
                <div className="px-6 py-16 text-center">
                    <div className="mb-4 text-4xl">✓</div>

                    <h3 className="font-semibold">No tasks found</h3>

                    <p className="mt-2 text-sm text-slate-500">
                        {search
                            ? 'Try a different search term.'
                            : 'Create a task to get started.'}
                    </p>
                </div>
            ) : (
                // Display each task using the TaskItem component.
                tasks.map((task) => (
                    <TaskItem
                        key={task.id}
                        task={task}
                        busy={workingTaskId === task.id}
                        onToggleStatus={onToggleStatus}
                        onEdit={onEdit}
                        onDelete={onDelete}
                    />
                ))
            )}
        </div>
    );
}
