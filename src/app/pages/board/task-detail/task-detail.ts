import { Component, input, inject, output } from '@angular/core';
import { Task } from '../../../shared/interfaces/task.interface';
import { getInitials } from '../../../shared/utils/utils.contact';
import {
  getCategoryLabel,
  formatDueDate,
  getPriorityLabel,
} from '../../../shared/utils/utils.task';
import { TasksService } from '../../../shared/services/tasks.service';

@Component({
  selector: 'app-task-detail',
  imports: [],
  templateUrl: './task-detail.html',
  styleUrl: './task-detail.scss',
})
export class TaskDetail {
  tasksService = inject(TasksService);
  task = input.required<Task>();
  taskDeleted = output();
  taskService = inject(TasksService);
  contactInitials = getInitials;
  categoryLabel = getCategoryLabel;
  dueDate = formatDueDate;
  priorityLabel = getPriorityLabel;

  async deleteTask(task: Task) {
    await this.taskService.deleteTask(task);
    this.taskDeleted.emit();
  }

  editTask(task: Task) {
    this.taskService.updateTask(task);
  }
}
