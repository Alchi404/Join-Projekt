import { Component, input, computed, output, signal } from '@angular/core';
import { Task, TaskStatus, BoardColumns } from '../../../shared/interfaces/task.interface';
import { Avatar } from '../../../shared/components/avatar/avatar';
import { CategoryBadge } from '../../../shared/components/category-badge/category-badge';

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

  otherColumns = computed(() => {
    return BoardColumns.filter((column) => column.status !== this.task().status);
  });

  toggleMenu(event: Event) {
    event.stopPropagation();
    this.menuOpen.set(!this.menuOpen());
  }

  selectColumn(event: Event, status: TaskStatus) {
    event.stopPropagation();
    this.menuOpen.set(false);
    this.moveTo.emit(status);
  }

  countSubTasksDone = computed(() => {
    let subtasksDone = this.task().subtasks.filter((subtask) => subtask.done === true);
    return subtasksDone.length;
  });

  visibleContacts = computed(() => {
    return this.task().task_contacts.slice(0, 3);
  });

  hiddenContactsCount = computed(() => {
    return this.task().task_contacts.length - 3;
  });

  titlePreview = computed(() => {
    const title = this.task().title;
    if (title.length <= 22) return title;
    return title.slice(0, 22) + '...';
  });

  descriptionPreview = computed(() => {
    const description = this.task().description ?? '';
    if (description.length <= 45) return description;
    return description.slice(0, 45) + '...';
  });
}