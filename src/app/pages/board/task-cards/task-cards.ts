import { Component, input, computed, output, signal } from '@angular/core';
import { Task, TaskStatus, BoardColumns } from '../../../shared/interfaces/task.interface';
import { Avatar } from '../../../shared/components/avatar/avatar';
import { CategoryBadge } from '../../../shared/components/category-badge/category-badge';

/** Small task card on the board. */
@Component({
  imports: [Avatar, CategoryBadge],
  selector: 'app-task-cards',
  styleUrl: './task-cards.scss',
  templateUrl: './task-cards.html',
})
export class TaskCards {
  task = input.required<Task>();
  taskCardDialog = output<Task>();
  moveTo = output<TaskStatus>();
  menuOpen = signal(false);

  /** All columns except the current one, used for the move menu. */
  otherColumns = computed(() => {
    return BoardColumns.filter((column) => column.status !== this.task().status);
  });


  /**
   * Opens or closes the move menu without opening the task.
   *
   * @param event - The click event.
   */
  toggleMenu(event: Event) {
    event.stopPropagation();
    this.menuOpen.set(!this.menuOpen());
  }


  /**
   * Moves the task to the selected column and closes the menu.
   *
   * @param event - The click event.
   * @param status - The selected status.
   */
  selectColumn(event: Event, status: TaskStatus) {
    event.stopPropagation();
    this.menuOpen.set(false);
    this.moveTo.emit(status);
  }

  /** Number of finished subtasks. */
  countSubTasksDone = computed(() => {
    const subtasksDone = this.task().subtasks.filter((subtask) => subtask.done === true);
    return subtasksDone.length;
  });

  /** The first three assigned contacts. */
  visibleContacts = computed(() => {
    return this.task().task_contacts.slice(0, 3);
  });

  /** Number of assigned contacts that are not shown. */
  hiddenContactsCount = computed(() => {
    return this.task().task_contacts.length - 3;
  });

  /** Title shortened to 22 characters. */
  titlePreview = computed(() => {
    const title = this.task().title;
    if (title.length <= 22) return title;
    return title.slice(0, 22) + '...';
  });

  /** Description shortened to 45 characters. */
  descriptionPreview = computed(() => {
    const description = this.task().description ?? '';
    if (description.length <= 45) return description;
    return description.slice(0, 45) + '...';
  });
}
