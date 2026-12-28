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

/** Values of the task form. */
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

/** Form to create or edit a task. */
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

  /** Text of the category dropdown. */
  categoryText = computed(() => {
    const category = this.formModel().category;
    return category === '' ? 'Select task category' : getCategoryLabel(category);
  });

  /** Due date shown as dd/mm/yyyy. */
  displayDate = computed(() => {
    const date = this.formModel().dueDate;
    if (!date) return '';
    const [year, month, day] = date.split('-');
    return `${day}/${month}/${year}`;
  });


  /**
   * Fills the form when a task is edited.
   */
  constructor() {
    effect(() => {
      const task = this.edit();
      if (task) {
        this.formModel.set(taskToFormModel(task));
      }
    });
  }


  /**
   * Opens the native date picker.
   */
  openDatePicker() {
    this.datePicker()?.nativeElement.showPicker();
  }


  /**
   * Sets the due date.
   *
   * @param date - The date as yyyy-mm-dd.
   */
  setDueDate(date: string) {
    this.formModel.update((model) => ({ ...model, dueDate: date }));
    this.taskForm.dueDate().markAsTouched();
  }


  /**
   * Sets the priority.
   *
   * @param priority - The selected priority.
   */
  setPriority(priority: TaskPriority) {
    this.formModel.update((model) => ({ ...model, priority: priority }));
  }


  /**
   * Sets the assigned contacts.
   *
   * @param contactIds - The ids of the assigned contacts.
   */
  setContactIds(contactIds: number[]) {
    this.formModel.update((model) => ({ ...model, contactIds: contactIds }));
  }


  /**
   * Sets the subtasks.
   *
   * @param subtasks - The new list of subtasks.
   */
  setSubtasks(subtasks: Subtask[]) {
    this.formModel.update((model) => ({ ...model, subtasks: subtasks }));
  }


  /**
   * Opens or closes the category dropdown.
   */
  toggleCategory() {
    this.categoryOpen.set(!this.categoryOpen());
  }


  /**
   * Closes the category dropdown when the user clicks outside of it.
   *
   * @param event - The click event of the document.
   */
  closeCategoryOnOutsideClick(event: MouseEvent) {
    if (!this.categoryOpen()) return;
    const dropdown = this.categoryDropdown()?.nativeElement;
    if (dropdown?.contains(event.target as Node)) return;
    this.categoryOpen.set(false);
  }


  /**
   * Selects a category and closes the dropdown.
   *
   * @param category - The selected category.
   */
  selectCategory(category: TaskCategory) {
    this.formModel.update((model) => ({ ...model, category: category }));
    this.categoryOpen.set(false);
  }


  /**
   * Marks all required fields as touched to show the error messages.
   */
  touchAll() {
    this.taskForm.title().markAsTouched();
    this.taskForm.dueDate().markAsTouched();
    this.taskForm.category().markAsTouched();
  }


  /**
   * Resets the touched state of all required fields.
   */
  untouchAll() {
    this.taskForm.title().reset();
    this.taskForm.dueDate().reset();
    this.taskForm.category().reset();
  }


  /**
   * Validates the form and saves, creates or updates the task.
   *
   * @param event - The submit event of the form.
   */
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


  /**
   * Saves the task from the board dialog and shows a toast.
   */
  async saveFromBoard() {
    const saved = await this.taskService.saveTask(this.formModel(), this.status());
    if (!saved) return;
    this.toastService.show('Task added to board', './assets/icon/board.svg', true);
    this.clearTaskform();
    this.created.emit();
  }


  /**
   * Resets all form values.
   */
  clearTaskform() {
    this.formModel.set(this.taskService.emptyTaskForm);
    this.untouchAll();
  }


  /**
   * Resets the form and informs the parent.
   */
  cancelTask() {
    this.clearTaskform();
    this.canceled.emit();
  }
}
