import { Component, inject } from '@angular/core';
import { TasksService } from '../../shared/services/tasks.service';
import { Task, TaskStatus } from '../../shared/interfaces/task.interface';

interface BoardColumn {
  status: TaskStatus;
  title: string;
}

@Component({
  selector: 'app-board',
  imports: [],
  templateUrl: './board.html',
  styleUrl: './board.scss',
})
export class Board {
  tasksService = inject(TasksService);

  columns: BoardColumn[] = [
    { status: 'todo', title: 'To do' },
    { status: 'in-progress', title: 'In progress' },
    { status: 'await-feedback', title: 'Await feedback' },
    { status: 'done', title: 'Done' },
  ];

  getTasksByStatus(status: TaskStatus): Task[] {
    return this.tasksService.tasksArray().filter(task => task.status === status);
  }
}