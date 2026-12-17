import { Component, inject, signal, computed } from '@angular/core';
import { TasksService } from '../../shared/services/tasks.service';
import { Task, TaskStatus, BoardColumns } from '../../shared/interfaces/task.interface';
import { TaskCards } from './task-cards/task-cards';
import { DialogWrapper } from '../../shared/components/dialog-wrapper/dialog-wrapper';
import { TaskDetail } from './task-detail/task-detail';
import { TaskForm, TaskFormModel } from '../../shared/components/task-form/task-form';
import { formModelToTaskRow } from '../../shared/utils/utils.task';
import { Router } from '@angular/router';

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
  router = inject(Router);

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
  draggedTask = signal<Task | null>(null);
  dragOverStatus = signal<TaskStatus | null>(null);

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
    if (window.matchMedia('(max-Width: 800px)').matches) {
      this.router.navigate(['/add-task'], { queryParams: { status } });
    } else {
      this.addTaskStatus.set(status);
    }
  }

  closeAddTask() {
    this.addTaskStatus.set(null);
  }

  async editAccepted(form: TaskFormModel, task: Task) {
    await this.tasksService.updateTask(form, task);
    this.selectedEdit.set(null);
  }

  startDrag(event: DragEvent, task: Task) {
    event.dataTransfer?.setData('text/plain', String(task.id));
    (event.target as HTMLElement).classList.add('board__card--dragging');
    this.draggedTask.set(task);
  }

  endDrag(event: DragEvent) {
    (event.target as HTMLElement).classList.remove('board__card--dragging');
    this.draggedTask.set(null);
    this.dragOverStatus.set(null);
  }

  allowDrop(event: DragEvent, status: TaskStatus) {
    event.preventDefault();
    this.dragOverStatus.set(status);
  }

  leaveColumn(event: DragEvent) {
    const column = event.currentTarget as HTMLElement;
    if (column.contains(event.relatedTarget as Node)) return;
    this.dragOverStatus.set(null);
  }

  async dropTask(status: TaskStatus) {
    const task = this.draggedTask();
    this.dragOverStatus.set(null);
    if (!task || task.status === status) return;
    await this.tasksService.updateTaskStatus(task, status);
  }

  showDropZone(status: TaskStatus): boolean {
    const task = this.draggedTask();
    return this.dragOverStatus() === status && task !== null && task.status !== status;
  }

  moveTask(task: Task, status: TaskStatus) {
    this.tasksService.updateTaskStatus(task, status);
  }
}
