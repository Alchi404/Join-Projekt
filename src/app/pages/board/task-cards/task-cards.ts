import { Component, input, computed, output } from '@angular/core';
import { Task } from '../../../shared/interfaces/task.interface';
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

  descriptionPreview = computed(() => {
    const description = this.task().description ?? '';
    if (description.length <= 50) return description;
    return description.slice(0, 50) + '...';
  });
}