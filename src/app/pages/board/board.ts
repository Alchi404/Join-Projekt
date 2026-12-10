import { Component, inject, signal } from '@angular/core';
import { TasksService } from '../../shared/services/tasks.service';
import { Task, TaskStatus, BoardColumns } from '../../shared/interfaces/task.interface';
import { TaskCards } from './task-cards/task-cards';
import { DialogWrapper } from '../../shared/components/dialog-wrapper/dialog-wrapper';

@Component({
  selector: 'app-board',
  imports: [TaskCards, DialogWrapper],
  templateUrl: './board.html',
  styleUrl: './board.scss',
})
export class Board {
  tasksService = inject(TasksService);
  columns = BoardColumns;
  selectedCard = signal<Task | null>(null);

  getTasksByStatus(status: TaskStatus): Task[] {
    return this.tasksService.tasksArray().filter((task) => task.status === status);
  }

  selecetedCardDialog(task: Task) {
    this.selectedCard.set(task);
  }

  closeDialog() {
    this.selectedCard.set(null);
  }
}
