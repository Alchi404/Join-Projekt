import { Component, input } from '@angular/core';
import { Task } from '../../../shared/interfaces/task.interface';
import { getInitials } from '../../../shared/utils/utils.contact';
import { getCategoryLabel, formatDueDate, getPriorityLabel } from '../../../shared/utils/utils.task';

@Component({
  selector: 'app-task-detail',
  imports: [],
  templateUrl: './task-detail.html',
  styleUrl: './task-detail.scss',
})
export class TaskDetail {
  task = input.required<Task>();
  contactInitials = getInitials;
  categoryLabel = getCategoryLabel;
  dueDate = formatDueDate;
  priorityLabel = getPriorityLabel;
}