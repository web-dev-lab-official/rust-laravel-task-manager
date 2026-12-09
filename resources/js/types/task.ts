
export type Priority = 'low' | 'medium' | 'high';

export type Status = 'pending' | 'completed';

export type Filter = 'all' | Status;

export interface Task {
    id: number;
    title: string;
    description: string | null;
    priority: Priority;
    status: Status;
    created_at: string;
    updated_at: string;
}

export interface TaskFormData {
    title: string;
    description: string | null;
    priority: Priority;
}

// Default values for the create task form.
export const emptyTaskForm: TaskFormData = {
    title: '',
    description: null,
    priority: 'medium',
};
