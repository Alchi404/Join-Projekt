import { TaskFormModel } from '../components/task-form/task-form';
import {
  Subtask,
  Task,
  TaskCategory,
  TaskPriority,
  TaskRow,
  TaskStatus,
} from '../interfaces/task.interface';


/**
 * Returns the readable name of a category.
 *
 * @param category - The category.
 * @returns User Story or Technical Task.
 */
export function getCategoryLabel(category: TaskCategory): string {
  return category === 'user-story' ? 'User Story' : 'Technical Task';
}


/**
 * Formats a date as dd/mm/yyyy.
 *
 * @param date - The date as yyyy-mm-dd.
 * @returns The formatted date.
 */
export function formatDueDate(date: string): string {
  const [year, month, day] = date.split('-');
  return `${day}/${month}/${year}`;
}


/**
 * Returns the priority with a capital first letter.
 *
 * @param priority - The priority.
 * @returns The readable priority.
 */
export function getPriorityLabel(priority: TaskPriority): string {
  return priority[0].toUpperCase() + priority.slice(1);
}


/**
 * Returns today as yyyy-mm-dd.
 *
 * @returns The date of today.
 */
export function getTodayString(): string {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${today.getFullYear()}-${month}-${day}`;
}


/**
 * Converts a task into form values.
 *
 * @param task - The task.
 * @returns The values for the task form.
 */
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


/**
 * Converts form values into a row of the tasks table.
 *
 * @param model - The values of the task form.
 * @param status - The status of the task.
 * @returns The row to save.
 */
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


/**
 * Converts subtasks into rows of the subtasks table.
 *
 * @param taskId - The id of the task.
 * @param subtasks - The subtasks.
 * @returns The rows to save.
 */
export function formModelToSubTaskRow(taskId: number, subtasks: Subtask[]) {
  return subtasks.map((subtask) => ({ task_id: taskId, title: subtask.title, done: subtask.done }));
}


/**
 * Converts contact ids into rows of the task_contacts table.
 *
 * @param taskId - The id of the task.
 * @param contactIds - The ids of the assigned contacts.
 * @returns The rows to save.
 */
export function formModelToTaskContactsRow(taskId: number, contactIds: number[]) {
  return contactIds.map((id) => ({ task_id: taskId, contact_id: id }));
}
