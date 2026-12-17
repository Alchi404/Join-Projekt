import { Component, inject } from '@angular/core';
import { TaskForm, TaskFormModel } from '../../shared/components/task-form/task-form';
import { TasksService } from '../../shared/services/tasks.service';

@Component({
  selector: 'app-add-task',
  imports: [TaskForm],
  styleUrl: './add-task.scss',
  templateUrl: './add-task.html',
})
export class AddTask {
  taskService = inject(TasksService);
  
  createTask(taskForm: TaskFormModel) {
    if (!taskForm.taskStatus) {
      this.taskService.saveTask(taskForm, 'todo');
    } else {
      this.taskService.saveTask(taskForm, taskForm.taskStatus);
    }
  }
}
