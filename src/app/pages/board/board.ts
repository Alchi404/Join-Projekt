import { Component, inject, signal, computed } from '@angular/core';
import { TasksService } from '../../shared/services/tasks.service';
import { Task, TaskStatus, BoardColumns } from '../../shared/interfaces/task.interface';
import { TaskCards } from './task-cards/task-cards';
import { DialogWrapper } from '../../shared/components/dialog-wrapper/dialog-wrapper';
import { TaskDetail } from './task-detail/task-detail';
import { TaskForm, TaskFormModel } from '../../shared/components/task-form/task-form';
import { formModelToTaskRow } from '../../shared/utils/utils.task';

@Component({
  selector: 'app-board',
  imports: [TaskCards, DialogWrapper, TaskDetail, TaskForm],
  templateUrl: './board.html',
  styleUrl: './board.scss',
})
export class Board {
  tasksService = inject(TasksService);
  columns = BoardColumns;
  selectedTaskId = signal<number | null>(null);
  selectedEdit = signal<Task | null>(null);

  openEditDialog(task: Task) {
    this.selectedEdit.set(task);
  }

  selectedCard = computed(() => {
    const matches = this.tasksService
      .tasksArray()
      .filter((task) => task.id === this.selectedTaskId());
    return matches.length > 0 ? matches[0] : null;
  });
  searchTerm = signal('');
  addTaskStatus = signal<TaskStatus | null>(null);
  task = signal<Task | null>(null);

  getTasksByStatus(status: TaskStatus): Task[] {
    const tasksInColumn = this.tasksService.tasksArray().filter((task) => task.status === status);
    return tasksInColumn.filter((task) => this.matchesSearch(task));
  }

  matchesSearch(task: Task): boolean {
    const term = this.searchTerm().trim().toLowerCase();
    if (!term) return true;
    const title = task.title.toLowerCase();
    const description = (task.description ?? '').toLowerCase();
    return title.includes(term) || description.includes(term);
  }

  hasNoResults(): boolean {
    const foundTasks = this.tasksService.tasksArray().filter((task) => this.matchesSearch(task));
    return this.searchTerm().trim() !== '' && foundTasks.length === 0;
  }

  selecetedCardDialog(task: Task) {
    this.selectedTaskId.set(task.id ?? null);
  }

  closeDialog() {
    this.selectedEdit.set(null);
    this.selectedTaskId.set(null);
  }

  openAddTask(status: TaskStatus) {
    this.addTaskStatus.set(status);
  }

  closeAddTask() {
    this.addTaskStatus.set(null);
  }

  async editAccepted(form: TaskFormModel, task: Task) {
    await this.tasksService.updateTask(form, task);
    this.selectedEdit.set(null);
  }
}
