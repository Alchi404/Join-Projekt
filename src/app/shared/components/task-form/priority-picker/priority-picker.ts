import { Component, input, output } from '@angular/core';
import { TaskPriority } from '../../../interfaces/task.interface';

@Component({
  selector: 'app-priority-picker',
  imports: [],
  templateUrl: './priority-picker.html',
  styleUrl: './priority-picker.scss',
})
export class PriorityPicker {
  selected = input.required<TaskPriority>();
  selectedChange = output<TaskPriority>();

  priorities: { value: TaskPriority; label: string }[] = [
    { value: 'urgent', label: 'Urgent' },
    { value: 'medium', label: 'Medium' },
    { value: 'low', label: 'Low' },
  ];
}