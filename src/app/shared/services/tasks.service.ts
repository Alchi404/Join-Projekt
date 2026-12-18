import { Injectable, inject, signal } from '@angular/core';
import { SupabaseService } from './supabase.service';
import { Task, Subtask, TaskRow, TaskStatus } from '../interfaces/task.interface';
import { TaskFormModel } from '../components/task-form/task-form';
import {
  formModelToSubTaskRow,
  formModelToTaskContactsRow,
  formModelToTaskRow,
  taskToFormModel,
} from '../utils/utils.task';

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

  constructor() {
    this.loadTasks();
  }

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

  async updateTaskStatus(task: Task, status: TaskStatus): Promise<boolean> {
    const previousTasks = this.tasksArray();
    this.tasksArray.update((list) =>
      list.map((actualTask) =>
        actualTask.id === task.id ? { ...actualTask, status: status } : actualTask,
      ),
    );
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

  async loadSingleTask(task: Task) {
    try {
      const { data, error } = await this.supabase
        .from('tasks')
        .select('*, subtasks(*), task_contacts(contacts(*))')
        .eq('id', task.id)
        .single();
      if (error) throw error;
      this.tasksArray.update((list) =>
        list.map((actualTask) => (actualTask.id === data.id ? data : actualTask)),
      );
    } catch (error) {
      console.log('Failed loading Task: ', error);
    }
  }

  async updateTask(taskForm: TaskFormModel, task: Task): Promise<void> {
    const taskId = task.id;
    if (taskId === undefined) return;
    try {
      const { error: updateTaskError } = await this.supabase
        .from('tasks')
        .update(formModelToTaskRow(taskForm, task.status))
        .eq('id', taskId);
      if (updateTaskError) throw updateTaskError;
      const { error: delSubtasksError } = await this.supabase
        .from('subtasks')
        .delete()
        .match({ task_id: taskId });
      if (delSubtasksError) throw delSubtasksError;
      const { error: delContactsError } = await this.supabase
        .from('task_contacts')
        .delete()
        .match({ task_id: taskId });
      if (delContactsError) throw delContactsError;
      await this.insertRelativeTasks(taskForm, task);
      await this.loadSingleTask(task);
    } catch (error) {
      console.log('Failed uploading data into database: ', error);
    }
  }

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
      console.log('Failed uploading data into database: ', error);
      return false;
    }
  }

  async insertRelativeTasks(taskForm: TaskFormModel, task: Task) {
    const taskId = task.id;
    if (taskId === undefined) return;
    try {
      const { error: updateSubtasksError } = await this.supabase
        .from('subtasks')
        .insert(formModelToSubTaskRow(taskId, taskForm.subtasks));
      if (updateSubtasksError) throw updateSubtasksError;
      const { error: updateTaskContactsError } = await this.supabase
        .from('task_contacts')
        .insert(formModelToTaskContactsRow(taskId, taskForm.contactIds));
      if (updateTaskContactsError) throw updateTaskContactsError;
    } catch (error) {
      console.log('Failed uploading data into database: ', error);
    }
  }

  async deleteTask(task: Task): Promise<boolean> {
    try {
      const { error } = await this.supabase.from('tasks').delete().eq('id', task.id);
      if (error) throw error;
      this.tasksArray.update((list) => list.filter((actualTask) => actualTask.id !== task.id));
      return true;
    } catch (error) {
      console.log('Failed deleting task from database: ', error);
      return false;
    }
  }
}