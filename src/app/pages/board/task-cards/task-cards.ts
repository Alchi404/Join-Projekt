import { Component, input, computed, output } from '@angular/core';
import { getInitials } from '../../../shared/utils/utils.contact';
import { getCategoryLabel } from '../../../shared/utils/utils.task';
import { Task } from '../../../shared/interfaces/task.interface';

@Component({
  imports: [],
  selector: 'app-task-cards',
  styleUrl: './task-cards.scss',
  templateUrl: './task-cards.html',
})
export class TaskCards {
  task = input.required<Task>();
  taskCardDialog = output<Task>();
  contactInitials = getInitials;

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

  categoryLabel = computed(() => {
    return getCategoryLabel(this.task().category);
  });

  descriptionPreview = computed(() => {
    const description = this.task().description ?? '';
    if (description.length <= 50) return description;
    return description.slice(0, 50) + '...';
  });
}