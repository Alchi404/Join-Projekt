import { Injectable, inject, signal } from '@angular/core';
import { SupabaseService } from './supabase.service';
import { Task, Subtask, TaskStatus } from '../interfaces/task.interface';
import { TaskFormModel } from '../components/task-form/task-form';
import {
  formModelToSubTaskRow,
  formModelToTaskContactsRow,
  formModelToTaskRow,
} from '../utils/utils.task';

/** Loads and saves tasks, subtasks and assigned contacts in Supabase. */
@Injectable({
  providedIn: 'root',
})
export class TasksService {
  supabase = inject(SupabaseService).client;

  tasksArray = signal<Task[]>([]);

  emptyTaskForm: TaskFormModel = {
    title: '',
    description: '',
    dueDate: '',
    priority: 'medium',
    category: '',
    contactIds: [],
    subtasks: [],
  };


  /**
   * Loads the tasks when the service is created.
   */
  constructor() {
    this.loadTasks();
  }


  /**
   * Loads all tasks with subtasks and contacts.
   */
  async loadTasks(): Promise<void> {
    try {
      const { data, error } = await this.supabase
        .from('tasks')
        .select('*, subtasks(*), task_contacts(contacts(*))')
        .order('due_date')
        .order('id')
        .order('id', { referencedTable: 'subtasks' });
      if (error) throw error;
      this.tasksArray.set(data);
    } catch (error) {
      this.tasksArray.set([]);
    }
  }


  /**
   * Marks a subtask as done or not done.
   *
   * @param subtask - The clicked subtask.
   * @returns True if it was saved.
   */
  async toggleSubtask(subtask: Subtask): Promise<boolean> {
    try {
      const { error } = await this.supabase
        .from('subtasks')
        .update({ done: !subtask.done })
        .eq('id', subtask.id);
      if (error) throw error;
      await this.loadTasks();
      return true;
    } catch (error) {
      return false;
    }
  }


  /**
   * Moves a task to another column. Resets the board if saving fails.
   *
   * @param task - The task to move.
   * @param status - The new status.
   * @returns True if it was saved.
   */
  async updateTaskStatus(task: Task, status: TaskStatus): Promise<boolean> {
    const previousTasks = this.tasksArray();
    this.setLocalStatus(task, status);
    try {
      const { error } = await this.supabase
        .from('tasks')
        .update({ status: status })
        .eq('id', task.id);
      if (error) throw error;
      return true;
    } catch (error) {
      this.tasksArray.set(previousTasks);
      return false;
    }
  }


  /**
   * Changes the status of a task only on the board.
   *
   * @param task - The task to move.
   * @param status - The new status.
   */
  setLocalStatus(task: Task, status: TaskStatus): void {
    this.tasksArray.update((list) =>
      list.map((actualTask) =>
        actualTask.id === task.id ? { ...actualTask, status: status } : actualTask,
      ),
    );
  }


  /**
   * Reloads one task and replaces it on the board.
   *
   * @param task - The task to reload.
   */
  async loadSingleTask(task: Task): Promise<void> {
    const { data, error } = await this.supabase
      .from('tasks')
      .select('*, subtasks(*), task_contacts(contacts(*))')
      .eq('id', task.id)
      .single();
    if (error) return;
    this.tasksArray.update((list) =>
      list.map((actualTask) => (actualTask.id === data.id ? data : actualTask)),
    );
  }


  /**
   * Updates a task with its subtasks and contacts.
   *
   * @param taskForm - The values of the task form.
   * @param task - The task to update.
   * @returns True if it was saved.
   */
  async updateTask(taskForm: TaskFormModel, task: Task): Promise<boolean> {
    if (task.id === undefined) return false;
    try {
      const { error } = await this.supabase
        .from('tasks')
        .update(formModelToTaskRow(taskForm, task.status))
        .eq('id', task.id);
      if (error) throw error;
      await this.deleteRelatedRows(task.id);
      await this.insertRelativeTasks(taskForm, task);
      await this.loadSingleTask(task);
      return true;
    } catch (error) {
      return false;
    }
  }


  /**
   * Deletes all subtasks and assigned contacts of a task.
   *
   * @param taskId - The id of the task.
   */
  async deleteRelatedRows(taskId: number): Promise<void> {
    const { error: subtasksError } = await this.supabase
      .from('subtasks')
      .delete()
      .match({ task_id: taskId });
    if (subtasksError) throw subtasksError;
    const { error: contactsError } = await this.supabase
      .from('task_contacts')
      .delete()
      .match({ task_id: taskId });
    if (contactsError) throw contactsError;
  }


  /**
   * Saves a new task with its subtasks and contacts.
   *
   * @param taskForm - The values of the task form.
   * @param taskStatus - The column of the new task.
   * @returns True if it was saved.
   */
  async saveTask(taskForm: TaskFormModel, taskStatus: TaskStatus): Promise<boolean> {
    try {
      const { data: newTask, error } = await this.supabase
        .from('tasks')
        .insert(formModelToTaskRow(taskForm, taskStatus))
        .select()
        .single();
      if (error) throw error;
      await this.insertRelativeTasks(taskForm, newTask);
      this.loadTasks();
      return true;
    } catch (error) {
      return false;
    }
  }


  /**
   * Saves the subtasks and assigned contacts of a task.
   *
   * @param taskForm - The values of the task form.
   * @param task - The saved task.
   */
  async insertRelativeTasks(taskForm: TaskFormModel, task: Task): Promise<void> {
    const taskId = task.id;
    if (taskId === undefined) return;
    const { error: subtasksError } = await this.supabase
      .from('subtasks')
      .insert(formModelToSubTaskRow(taskId, taskForm.subtasks));
    if (subtasksError) throw subtasksError;
    const { error: contactsError } = await this.supabase
      .from('task_contacts')
      .insert(formModelToTaskContactsRow(taskId, taskForm.contactIds));
    if (contactsError) throw contactsError;
  }


  /**
   * Deletes a task.
   *
   * @param task - The task to delete.
   * @returns True if it was deleted.
   */
  async deleteTask(task: Task): Promise<boolean> {
    try {
      const { error } = await this.supabase.from('tasks').delete().eq('id', task.id);
      if (error) throw error;
      this.tasksArray.update((list) => list.filter((actualTask) => actualTask.id !== task.id));
      return true;
    } catch (error) {
      return false;
    }
  }
}
