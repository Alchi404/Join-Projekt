import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TasksService } from '../../shared/services/tasks.service';
import { AuthService } from '../../shared/services/auth.service';
import { TaskStatus } from '../../shared/interfaces/task.interface';

/** Dashboard with task counts, next urgent deadline and greeting. */
@Component({
  selector: 'app-summary',
  imports: [RouterLink],
  templateUrl: './summary.html',
  styleUrl: './summary.scss',
})
export class Summary {
  tasksService = inject(TasksService);
  authService = inject(AuthService);
  tasks = this.tasksService.tasksArray;
  greeting = this.getGreeting();
  showGreetingOverlay = signal(this.shouldShowGreeting());

  todoCount = computed(() => this.countByStatus('todo'));
  doneCount = computed(() => this.countByStatus('done'));
  inProgressCount = computed(() => this.countByStatus('in-progress'));
  feedbackCount = computed(() => this.countByStatus('await-feedback'));

  /** All urgent tasks that are not done. */
  urgentTasks = computed(() => {
    return this.tasks().filter((task) => task.priority === 'urgent' && task.status !== 'done');
  });

  /** The earliest due date of all urgent tasks. */
  upcomingDeadline = computed(() => {
    const dates = this.urgentTasks().map((task) => task.due_date);
    if (dates.length === 0) return 'No upcoming deadline';
    dates.sort();
    return this.formatDate(dates[0]);
  });


  /**
   * Counts the tasks with a given status.
   *
   * @param status - The status to count.
   * @returns The number of tasks.
   */
  countByStatus(status: TaskStatus): number {
    const tasksWithStatus = this.tasks().filter((task) => task.status === status);
    return tasksWithStatus.length;
  }


  /**
   * Formats a date like "October 16, 2026".
   *
   * @param date - The date as yyyy-mm-dd.
   * @returns The formatted date.
   */
  formatDate(date: string): string {
    const localDate = new Date(date + 'T00:00:00');
    return localDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  }


  /**
   * Returns the greeting for the current time of day.
   *
   * @returns Good morning, Good afternoon or Good evening.
   */
  getGreeting(): string {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  }


  /**
   * Checks if the mobile greeting was already shown in this session.
   *
   * @returns True only on the first visit after login.
   */
  shouldShowGreeting(): boolean {
    if (sessionStorage.getItem('greetingShown')) return false;
    sessionStorage.setItem('greetingShown', 'true');
    return true;
  }


  /**
   * Hides the mobile greeting after its animation.
   */
  hideGreetingOverlay() {
    this.showGreetingOverlay.set(false);
  }
}
