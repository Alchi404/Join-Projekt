import { Component, input, inject, output } from '@angular/core';
import { Task } from '../../../shared/interfaces/task.interface';
import { Avatar } from '../../../shared/components/avatar/avatar';
import { formatDueDate, getPriorityLabel } from '../../../shared/utils/utils.task';
import { CategoryBadge } from '../../../shared/components/category-badge/category-badge';
import { TasksService } from '../../../shared/services/tasks.service';

/** Detail view of a task inside the board dialog. */
@Component({
  selector: 'app-task-detail',
  imports: [Avatar, CategoryBadge],
  templateUrl: './task-detail.html',
  styleUrl: './task-detail.scss',
})
export class TaskDetail {
  tasksService = inject(TasksService);
  task = input.required<Task>();
  taskDeleted = output();
  openEdit = output();
  dueDate = formatDueDate;
  priorityLabel = getPriorityLabel;


  /**
   * Deletes the task and informs the board.
   *
   * @param task - The task to delete.
   */
  async deleteTask(task: Task) {
    await this.tasksService.deleteTask(task);
    this.taskDeleted.emit();
  }
}
