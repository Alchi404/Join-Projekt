import { Component, input, computed, output } from '@angular/core';
import { getInitials } from '../../../shared/utils/utils.contact';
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
}
