import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TasksService } from '../../shared/services/tasks.service';
import { TaskStatus } from '../../shared/interfaces/task.interface';

@Component({
    selector: 'app-summary',
    imports: [RouterLink],
    templateUrl: './summary.html',
    styleUrl: './summary.scss',
})
export class Summary {
    tasksService = inject(TasksService);
    tasks = this.tasksService.tasksArray;
    greeting = this.getGreeting();

    todoCount = computed(() => this.countByStatus('todo'));
    doneCount = computed(() => this.countByStatus('done'));
    inProgressCount = computed(() => this.countByStatus('in-progress'));
    feedbackCount = computed(() => this.countByStatus('await-feedback'));

    urgentTasks = computed(() => {
        return this.tasks().filter((task) => task.priority === 'urgent' && task.status !== 'done');
    });

    upcomingDeadline = computed(() => {
        const dates = this.urgentTasks().map((task) => task.due_date);
        if (dates.length === 0) return 'No upcoming deadline';
        dates.sort();
        return this.formatDate(dates[0]);
    });

    countByStatus(status: TaskStatus): number {
        const tasksWithStatus = this.tasks().filter((task) => task.status === status);
        return tasksWithStatus.length;
    }

    formatDate(date: string): string {
        const localDate = new Date(date + 'T00:00:00');
        return localDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    }

    getGreeting(): string {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good morning';
        if (hour < 18) return 'Good afternoon';
        return 'Good evening';
    }
}