import { Component } from '@angular/core';
import { TaskForm } from '../../shared/components/task-form/task-form';

@Component({
  selector: 'app-add-task',
  imports: [TaskForm],
  styleUrl: './add-task.scss',
  templateUrl: './add-task.html',
})
export class AddTask { }
