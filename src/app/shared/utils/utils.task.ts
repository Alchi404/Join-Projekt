import { TaskFormModel } from '../components/task-form/task-form';
import {
  Subtask,
  Task,
  TaskCategory,
  TaskPriority,
  TaskRow,
  TaskStatus,
} from '../interfaces/task.interface';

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

export function taskToFormModel(task: Task): TaskFormModel {
  return {
    title: task.title,
    description: task.description ?? '',
    dueDate: task.due_date,
    priority: task.priority,
    category: task.category,
    contactIds: task.task_contacts.map((entry) => entry.contacts.id ?? 0),
    subtasks: task.subtasks,
  };
}

export function formModelToTaskRow(model: TaskFormModel, status: TaskStatus): TaskRow {
  return {
    title: model.title,
    description: model.description || null,
    due_date: model.dueDate,
    priority: model.priority,
    category: model.category as TaskCategory,
    status: status,
  };
}

export function formModelToSubTaskRow(taskId: number, subtasks: Subtask[]) {
  return subtasks.map((task) => ({task_id: taskId, title: task.title, done: task.done}) );
}
export function formModelToTaskContactsRow(taskId: number, contactsIds: number[]) {
  return contactsIds.map((id) => ({task_id: taskId, contact_id: id }));
}


