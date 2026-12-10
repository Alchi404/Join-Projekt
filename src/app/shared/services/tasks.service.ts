import { Injectable, inject, signal } from '@angular/core';
import { SupabaseService } from './supabase.service';
import { Task } from '../interfaces/task.interface';

@Injectable({
    providedIn: 'root',
})
export class TasksService {
    supabase = inject(SupabaseService).client;

    tasksArray = signal<Task[]>([]);

    constructor() {
        this.loadTasks();
    }

    //wieso beim error set []? also gibt es ein konkreten grund oder einfach nur zur sicherheit?
    async loadTasks(): Promise<void> {
        try {
            const { data, error } = await this.supabase
                .from('tasks')
                .select('*, subtasks(*), task_contacts(contacts(*))')
                .order('due_date');
            if (error) throw error;
            this.tasksArray.set(data);
            console.log(data);
        } catch (error) {
            console.log('Tasks error:', error);
            this.tasksArray.set([]);
        }
    }
}