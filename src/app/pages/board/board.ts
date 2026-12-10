import { Component, inject } from '@angular/core';
import { TasksService } from '../../shared/services/tasks.service';
import { Task, TaskStatus, BoardColumns } from '../../shared/interfaces/task.interface';
import { TaskCards } from './task-cards/task-cards';

@Component({
  selector: 'app-board',
  imports: [TaskCards],
  templateUrl: './board.html',
  styleUrl: './board.scss',
})
export class Board {
  tasksService = inject(TasksService);
  columns = BoardColumns;

  getTasksByStatus(status: TaskStatus): Task[] {
    return this.tasksService.tasksArray().filter((task) => task.status === status);
  }
}
