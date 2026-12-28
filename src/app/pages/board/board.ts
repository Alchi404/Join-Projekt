import { Component, inject, signal, computed } from '@angular/core';
import { TasksService } from '../../shared/services/tasks.service';
import { Task, TaskStatus, BoardColumns } from '../../shared/interfaces/task.interface';
import { TaskCards } from './task-cards/task-cards';
import { DialogWrapper } from '../../shared/components/dialog-wrapper/dialog-wrapper';
import { TaskDetail } from './task-detail/task-detail';
import { TaskForm, TaskFormModel } from '../../shared/components/task-form/task-form';
import { Router } from '@angular/router';

/** Kanban board with search, drag and drop and task dialogs. */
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
  searchTerm = signal('');
  addTaskStatus = signal<TaskStatus | null>(null);
  draggedTask = signal<Task | null>(null);
  dragOverStatus = signal<TaskStatus | null>(null);

  /** The task that is currently opened in the detail dialog. */
  selectedCard = computed(() => {
    const matches = this.tasksService
      .tasksArray()
      .filter((task) => task.id === this.selectedTaskId());
    return matches.length > 0 ? matches[0] : null;
  });


  /**
   * Returns all tasks of a column that match the search term.
   *
   * @param status - The status of the column.
   * @returns The filtered tasks.
   */
  getTasksByStatus(status: TaskStatus): Task[] {
    const tasksInColumn = this.tasksService.tasksArray().filter((task) => task.status === status);
    return tasksInColumn.filter((task) => this.matchesSearch(task));
  }


  /**
   * Checks if the title or description of a task contains the search term.
   *
   * @param task - The task to check.
   * @returns True if the task matches or the search is empty.
   */
  matchesSearch(task: Task): boolean {
    const term = this.searchTerm().trim().toLowerCase();
    if (!term) return true;
    const title = task.title.toLowerCase();
    const description = (task.description ?? '').toLowerCase();
    return title.includes(term) || description.includes(term);
  }


  /**
   * Checks if a search is active but no task was found.
   *
   * @returns True if no task matches the search term.
   */
  hasNoResults(): boolean {
    const foundTasks = this.tasksService.tasksArray().filter((task) => this.matchesSearch(task));
    return this.searchTerm().trim() !== '' && foundTasks.length === 0;
  }


  /**
   * Opens the edit dialog for a task.
   *
   * @param task - The task to edit.
   */
  openEditDialog(task: Task) {
    this.selectedEdit.set(task);
  }


  /**
   * Opens the detail dialog for a task.
   *
   * @param task - The clicked task.
   */
  selectedCardDialog(task: Task) {
    this.selectedTaskId.set(task.id ?? null);
  }


  /**
   * Closes the detail and the edit dialog.
   */
  closeDialog() {
    this.selectedEdit.set(null);
    this.selectedTaskId.set(null);
  }


  /**
   * Opens the add task dialog. On mobile it navigates to the add task page instead.
   *
   * @param status - The status the new task gets.
   */
  openAddTask(status: TaskStatus) {
    if (window.matchMedia('(max-width: 800px)').matches) {
      this.router.navigate(['/add-task'], { queryParams: { status } });
    } else {
      this.addTaskStatus.set(status);
    }
  }


  /**
   * Closes the add task dialog.
   */
  closeAddTask() {
    this.addTaskStatus.set(null);
  }


  /**
   * Saves the edited task and closes the edit dialog.
   *
   * @param form - The values of the task form.
   * @param task - The task that was edited.
   */
  async editAccepted(form: TaskFormModel, task: Task) {
    await this.tasksService.updateTask(form, task);
    this.selectedEdit.set(null);
  }


  /**
   * Starts dragging a task card.
   *
   * @param event - The drag event.
   * @param task - The dragged task.
   */
  startDrag(event: DragEvent, task: Task) {
    event.dataTransfer?.setData('text/plain', String(task.id));
    (event.target as HTMLElement).classList.add('board__card--dragging');
    this.draggedTask.set(task);
  }


  /**
   * Ends dragging and resets the drag state.
   *
   * @param event - The drag event.
   */
  endDrag(event: DragEvent) {
    (event.target as HTMLElement).classList.remove('board__card--dragging');
    this.draggedTask.set(null);
    this.dragOverStatus.set(null);
  }


  /**
   * Allows dropping on a column and highlights it.
   *
   * @param event - The drag event.
   * @param status - The status of the column.
   */
  allowDrop(event: DragEvent, status: TaskStatus) {
    event.preventDefault();
    this.dragOverStatus.set(status);
  }


  /**
   * Removes the highlight when the card leaves a column.
   *
   * @param event - The drag event.
   */
  leaveColumn(event: DragEvent) {
    const column = event.currentTarget as HTMLElement;
    if (column.contains(event.relatedTarget as Node)) return;
    this.dragOverStatus.set(null);
  }


  /**
   * Moves the dragged task into the column it was dropped on.
   *
   * @param status - The status of the target column.
   */
  async dropTask(status: TaskStatus) {
    const task = this.draggedTask();
    this.dragOverStatus.set(null);
    if (!task || task.status === status) return;
    await this.tasksService.updateTaskStatus(task, status);
  }


  /**
   * Checks if the drop zone of a column should be shown.
   *
   * @param status - The status of the column.
   * @returns True if a task is dragged over another column.
   */
  showDropZone(status: TaskStatus): boolean {
    const task = this.draggedTask();
    return this.dragOverStatus() === status && task !== null && task.status !== status;
  }


  /**
   * Moves a task to another column via the mobile menu.
   *
   * @param task - The task to move.
   * @param status - The new status.
   */
  moveTask(task: Task, status: TaskStatus) {
    this.tasksService.updateTaskStatus(task, status);
  }
}
