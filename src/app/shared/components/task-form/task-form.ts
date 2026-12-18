import { Component, ElementRef, signal, computed, input, output, effect, inject, viewChild } from '@angular/core';
import { form, FormField, required, validate } from '@angular/forms/signals';
import {
  TaskCategory,
  TaskPriority,
  TaskStatus,
  Subtask,
  Task,
} from '../../interfaces/task.interface';
import { getCategoryLabel, getTodayString, taskToFormModel } from '../../utils/utils.task';
import { PriorityPicker } from './priority-picker/priority-picker';
import { ContactSelect } from './contact-select/contact-select';
import { SubtaskEditor } from './subtask-editor/subtask-editor';
import { TasksService } from '../../services/tasks.service';
import { ToastService } from '../../services/toast.service';

export interface TaskFormModel {
  title: string;
  description: string;
  dueDate: string;
  priority: TaskPriority;
  category: TaskCategory | '';
  contactIds: number[];
  subtasks: Subtask[];
  taskStatus?: TaskStatus;
}

@Component({
  selector: 'app-task-form',
  imports: [FormField, PriorityPicker, ContactSelect, SubtaskEditor],
  templateUrl: './task-form.html',
  styleUrl: './task-form.scss',
  host: { '(document:click)': 'closeCategoryOnOutsideClick($event)' },
})
export class TaskForm {
  taskService = inject(TasksService);
  toastService = inject(ToastService);
  status = input<TaskStatus>('todo');
  edit = input<Task>();
  boardCreate = input<boolean>(false);
  editAccept = output<TaskFormModel>();
  createTask = output<TaskFormModel>();
  created = output();
  canceled = output();
  categoryOpen = signal(false);
  categoryDropdown = viewChild<ElementRef<HTMLElement>>('categoryDropdown');
  datePicker = viewChild<ElementRef<HTMLInputElement>>('datePicker');
  today = getTodayString();

  categories: { value: TaskCategory; label: string }[] = [
    { value: 'technical-task', label: 'Technical Task' },
    { value: 'user-story', label: 'User Story' },
  ];

  formModel = signal<TaskFormModel>(this.taskService.emptyTaskForm);

  taskForm = form(this.formModel, (path) => {
    required(path.title, { message: 'This field is required' });
    required(path.dueDate, { message: 'This field is required' });
    validate(path.dueDate, ({ value }) => {
      if (value() && value() < getTodayString()) {
        return { kind: 'pastDate', message: 'Date cannot be in the past' };
      }
      return null;
    });
    required(path.category, { message: 'This field is required' });
  });

  categoryText = computed(() => {
    const category = this.formModel().category;
    return category === '' ? 'Select task category' : getCategoryLabel(category);
  });

  displayDate = computed(() => {
    const date = this.formModel().dueDate;
    if (!date) return '';
    const [year, month, day] = date.split('-');
    return `${day}/${month}/${year}`;
  });

  constructor() {
    effect(() => {
      const task = this.edit();
      if (task) {
        this.formModel.set(taskToFormModel(task));
      }
    });
  }

  openDatePicker() {
    this.datePicker()?.nativeElement.showPicker();
  }

  setDueDate(date: string) {
    this.formModel.update((model) => ({ ...model, dueDate: date }));
    this.taskForm.dueDate().markAsTouched();
  }

  setPriority(priority: TaskPriority) {
    this.formModel.update((model) => ({ ...model, priority: priority }));
  }

  setContactIds(contactIds: number[]) {
    this.formModel.update((model) => ({ ...model, contactIds: contactIds }));
  }

  setSubtasks(subtasks: Subtask[]) {
    this.formModel.update((model) => ({ ...model, subtasks: subtasks }));
  }

  toggleCategory() {
    this.categoryOpen.set(!this.categoryOpen());
  }

  closeCategoryOnOutsideClick(event: MouseEvent) {
    if (!this.categoryOpen()) return;
    const dropdown = this.categoryDropdown()?.nativeElement;
    if (dropdown?.contains(event.target as Node)) return;
    this.categoryOpen.set(false);
  }

  selectCategory(category: TaskCategory) {
    this.formModel.update((model) => ({ ...model, category: category }));
    this.categoryOpen.set(false);
  }

  touchAll() {
    this.taskForm.title().markAsTouched();
    this.taskForm.dueDate().markAsTouched();
    this.taskForm.category().markAsTouched();
  }

  untouchAll() {
    this.taskForm.title().reset();
    this.taskForm.dueDate().reset();
    this.taskForm.category().reset();
  }

  editUpload(form: TaskFormModel) { }

  async onSubmit(event: Event) {
    event.preventDefault();
    this.touchAll();
    if (this.taskForm().invalid()) return;
    if (this.edit()) {
      this.editAccept.emit(this.formModel());
    } else if (!this.boardCreate()) {
      this.createTask.emit(this.formModel());
      this.clearTaskform();
    } else {
      await this.saveFromBoard();
    }
  }

  async saveFromBoard() {
    const saved = await this.taskService.saveTask(this.formModel(), this.status());
    if (!saved) return;
    this.toastService.show('Task added to board', './assets/icon/board.svg', true);
    this.clearTaskform();
    this.created.emit();
  }

  clearTaskform() {
    this.formModel.set(this.taskService.emptyTaskForm);
    this.untouchAll();
  }

  cancelTask() {
    this.clearTaskform()
    this.canceled.emit()
  }
}