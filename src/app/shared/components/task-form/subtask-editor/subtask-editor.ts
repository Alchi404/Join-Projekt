import { Component, input, output, signal } from '@angular/core';
import { Subtask } from '../../../interfaces/task.interface';

@Component({
  selector: 'app-subtask-editor',
  imports: [],
  templateUrl: './subtask-editor.html',
  styleUrl: './subtask-editor.scss',
})
export class SubtaskEditor {
  subtasks = input.required<Subtask[]>();
  subtasksChange = output<Subtask[]>();
  newSubtask = signal('');
  editingIndex = signal<number | null>(null);
  editText = signal('');

  addSubtask() {
    const title = this.newSubtask().trim();
    if (!title) return;
    const newSubtask: Subtask = { title: title, done: false };
    this.subtasksChange.emit([...this.subtasks(), newSubtask]);
    this.newSubtask.set('');
  }

  onSubtaskEnter(event: Event) {
    event.preventDefault();
    this.addSubtask();
  }

  startEdit(index: number) {
    this.editingIndex.set(index);
    this.editText.set(this.subtasks()[index].title);
  }

  saveEdit(index: number) {
    const title = this.editText().trim();
    if (!title) return this.deleteSubtask(index);
    const subtasks = this.subtasks().map((subtask, i) => (i === index ? { ...subtask, title: title } : subtask));
    this.subtasksChange.emit(subtasks);
    this.editingIndex.set(null);
  }

  deleteSubtask(index: number) {
    const subtasks = this.subtasks().filter((subtask, i) => i !== index);
    this.subtasksChange.emit(subtasks);
    this.editingIndex.set(null);
  }
}