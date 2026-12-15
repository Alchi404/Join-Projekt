import { Contact } from './contact.interface';

export type TaskStatus = 'todo' | 'in-progress' | 'await-feedback' | 'done';
export type TaskPriority = 'urgent' | 'medium' | 'low';
export type TaskCategory = 'user-story' | 'technical-task';
export type TaskRow = Omit<Task, 'id' | 'subtasks' | 'task_contacts'>;

export interface Subtask {
  id?: number;
  task_id?: number;
  title: string;
  done: boolean;
}

export interface TaskContact {
  contacts: Contact;
}

export interface Task {
  id?: number;
  title: string;
  description: string | null;
  due_date: string;
  priority: TaskPriority;
  category: TaskCategory;
  status: TaskStatus;
  subtasks: Subtask[];
  task_contacts: TaskContact[];
}

export interface BoardColumn {
  status: TaskStatus;
  title: string;
}

export const BoardColumns: BoardColumn[] = [
  { status: 'todo', title: 'To do' },
  { status: 'in-progress', title: 'In progress' },
  { status: 'await-feedback', title: 'Await feedback' },
  { status: 'done', title: 'Done' },
];
