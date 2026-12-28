import { Contact } from './contact.interface';

/** Column of a task on the board. */
export type TaskStatus = 'todo' | 'in-progress' | 'await-feedback' | 'done';

/** Priority of a task. */
export type TaskPriority = 'urgent' | 'medium' | 'low';

/** Category of a task. */
export type TaskCategory = 'user-story' | 'technical-task';

/** Task as it is saved in the tasks table. */
export type TaskRow = Omit<Task, 'id' | 'subtasks' | 'task_contacts'>;

/** A subtask of a task. */
export interface Subtask {
  id?: number;
  task_id?: number;
  title: string;
  done: boolean;
}

/** A contact assigned to a task. */
export interface TaskContact {
  contacts: Contact;
}

/** A task with its subtasks and contacts. */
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

/** A column on the board. */
export interface BoardColumn {
  status: TaskStatus;
  title: string;
}

/** All columns of the board in their order. */
export const BoardColumns: BoardColumn[] = [
  { status: 'todo', title: 'To do' },
  { status: 'in-progress', title: 'In progress' },
  { status: 'await-feedback', title: 'Await feedback' },
  { status: 'done', title: 'Done' },
];
