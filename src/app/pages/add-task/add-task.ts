import { Component, inject, input } from '@angular/core';
import { TaskForm, TaskFormModel } from '../../shared/components/task-form/task-form';
import { TasksService } from '../../shared/services/tasks.service';
import { Router } from '@angular/router';
import { ToastService } from '../../shared/services/toast.service';
import { TaskStatus } from '../../shared/interfaces/task.interface';

/** Page to create a new task. */
@Component({
  selector: 'app-add-task',
  imports: [TaskForm],
  styleUrl: './add-task.scss',
  templateUrl: './add-task.html',
})
export class AddTask {
  taskService = inject(TasksService);
  toastService = inject(ToastService);
  router = inject(Router);
  status = input<TaskStatus>('todo');


  /**
   * Saves a new task, shows a toast and navigates to the board.
   *
   * @param taskForm - The values of the task form.
   */
  async createTask(taskForm: TaskFormModel) {
    const status = this.status() ?? 'todo';
    const saved = await this.taskService.saveTask(taskForm, status);
    if (!saved) return;
    this.toastService.show('Task added to board', './assets/icon/board.svg', true);
    this.router.navigate(['/board']);
  }
}
