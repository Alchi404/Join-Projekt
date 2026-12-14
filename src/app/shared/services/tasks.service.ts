import { Injectable, inject, signal } from '@angular/core';
import { SupabaseService } from './supabase.service';
import { Task, Subtask } from '../interfaces/task.interface';

@Injectable({
    providedIn: 'root',
})
export class TasksService {
    supabase = inject(SupabaseService).client;

    tasksArray = signal<Task[]>([]);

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
}