import { Component, signal, inject, computed, input, output, effect } from '@angular/core';
import { form, FormField, required, validate } from '@angular/forms/signals';
import { TaskCategory, TaskPriority, TaskStatus, Subtask, Task } from '../../interfaces/task.interface';
import { Contact } from '../../interfaces/contact.interface';
import { ContactsService } from '../../services/contacts.service';
import { getInitials } from '../../utils/utils.contact';
import { getCategoryLabel, getTodayString, taskToFormModel } from '../../utils/utils.task';

export interface TaskFormModel {
  title: string;
  description: string;
  dueDate: string;
  priority: TaskPriority;
  category: TaskCategory | '';
  contactIds: number[];
  subtasks: Subtask[];
}

@Component({
  selector: 'app-task-form',
  imports: [FormField],
  templateUrl: './task-form.html',
  styleUrl: './task-form.scss',
})
export class TaskForm {
  contactsService = inject(ContactsService);
  status = input<TaskStatus>('todo');
  edit = input<Task>()
  editAccept = output<TaskFormModel>()
  created = output();
  contactInitials = getInitials;
  dropdownOpen = signal(false);
  categoryOpen = signal(false);
  newSubtask = signal('');
  editingIndex = signal<number | null>(null);
  editText = signal('');

  categories: { value: TaskCategory; label: string }[] = [
    { value: 'technical-task', label: 'Technical Task' },
    { value: 'user-story', label: 'User Story' },
  ];

  formModel = signal<TaskFormModel>({
    title: '',
    description: '',
    dueDate: '',
    priority: 'medium',
    category: '',
    contactIds: [],
    subtasks: [],
  });

  constructor(){
    effect(() => {
      const task = this.edit()
    if(task){
      this.formModel.set(taskToFormModel(task))
    }
    })
  }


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

  priorities: { value: TaskPriority; label: string }[] = [
    { value: 'urgent', label: 'Urgent' },
    { value: 'medium', label: 'Medium' },
    { value: 'low', label: 'Low' },
  ];

  selectPriority(priority: TaskPriority) {
    this.formModel.update((model) => ({ ...model, priority: priority }));
  }

  assignedContacts = computed(() => {
    const ids = this.formModel().contactIds;
    return this.contactsService.contactsArray().filter((contact) => ids.includes(contact.id ?? 0));
  });

  toggleDropdown() {
    this.dropdownOpen.set(!this.dropdownOpen());
  }

  isAssigned(contact: Contact): boolean {
    return this.formModel().contactIds.includes(contact.id ?? 0);
  }

  toggleContact(contact: Contact) {
    const id = contact.id ?? 0;
    const ids = this.formModel().contactIds;
    const newIds = this.isAssigned(contact) ? ids.filter((contactId) => contactId !== id) : [...ids, id];
    this.formModel.update((model) => ({ ...model, contactIds: newIds }));
  }

  categoryText = computed(() => {
    const category = this.formModel().category;
    return category === '' ? 'Select task category' : getCategoryLabel(category);
  });

  toggleCategory() {
    this.categoryOpen.set(!this.categoryOpen());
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

  addSubtask() {
    const title = this.newSubtask().trim();
    if (!title) return;
    const newSubtask: Subtask = { title: title, done: false };
    this.formModel.update((model) => ({ ...model, subtasks: [...model.subtasks, newSubtask] }));
    this.newSubtask.set('');
  }

  onSubtaskEnter(event: Event) {
    event.preventDefault();
    this.addSubtask();
  }

  startEdit(index: number) {
    this.editingIndex.set(index);
    this.editText.set(this.formModel().subtasks[index].title);
  }

  saveEdit(index: number) {
    const title = this.editText().trim();
    if (!title) return this.deleteSubtask(index);
    const subtasks = this.formModel().subtasks.map((subtask, i) => (i === index ? { ...subtask, title: title } : subtask));
    this.formModel.update((model) => ({ ...model, subtasks: subtasks }));
    this.editingIndex.set(null);
  }

  deleteSubtask(index: number) {
    const subtasks = this.formModel().subtasks.filter((subtask, i) => i !== index);
    this.formModel.update((model) => ({ ...model, subtasks: subtasks }));
    this.editingIndex.set(null);
  }

  editUpload(form: TaskFormModel){

  }

  onSubmit(event: Event){
    event.preventDefault()
    this.touchAll()
    if(this.taskForm().invalid()) return
    this.editAccept.emit(this.formModel())
  }
}