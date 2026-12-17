import { Component, inject } from '@angular/core';
import { TaskForm, TaskFormModel } from '../../shared/components/task-form/task-form';
import { TasksService } from '../../shared/services/tasks.service';
import { Router } from '@angular/router';
import { ToastService } from '../../shared/services/toast.service';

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

  async createTask(taskForm: TaskFormModel) {
    const status = taskForm.taskStatus ?? 'todo';
    const saved = await this.taskService.saveTask(taskForm, status);
    if (!saved) return;
    this.toastService.show('Task added to board', './assets/icon/board.svg', true);
    this.router.navigate(['/board']);
  }
}