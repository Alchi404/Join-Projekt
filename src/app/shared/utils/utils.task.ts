import { TaskCategory, TaskPriority } from '../interfaces/task.interface';

export function getCategoryLabel(category: TaskCategory): string {
    return category === 'user-story' ? 'User Story' : 'Technical Task';
}

export function formatDueDate(date: string): string {
    const [year, month, day] = date.split('-');
    return `${day}/${month}/${year}`;
}

export function getPriorityLabel(priority: TaskPriority): string {
    return priority[0].toUpperCase() + priority.slice(1);
}

export function getTodayString(): string {
    const today = new Date();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${today.getFullYear()}-${month}-${day}`;
}