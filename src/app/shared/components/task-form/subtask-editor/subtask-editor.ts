import { Component, input, output, signal } from '@angular/core';
import { Subtask } from '../../../interfaces/task.interface';

/** Input and list to add, edit and delete subtasks. */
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


  /**
   * Adds the entered subtask to the list.
   */
  addSubtask() {
    const title = this.newSubtask().trim();
    if (!title) return;
    const newSubtask: Subtask = { title: title, done: false };
    this.subtasksChange.emit([...this.subtasks(), newSubtask]);
    this.newSubtask.set('');
  }


  /**
   * Adds the subtask on Enter without submitting the form.
   *
   * @param event - The keyboard event.
   */
  onSubtaskEnter(event: Event) {
    event.preventDefault();
    this.addSubtask();
  }


  /**
   * Starts editing a subtask.
   *
   * @param index - The index of the subtask.
   */
  startEdit(index: number) {
    this.editingIndex.set(index);
    this.editText.set(this.subtasks()[index].title);
  }


  /**
   * Saves the edited subtask or deletes it if the text is empty.
   *
   * @param index - The index of the subtask.
   */
  saveEdit(index: number) {
    const title = this.editText().trim();
    if (!title) return this.deleteSubtask(index);
    const subtasks = this.subtasks().map((subtask, i) => (i === index ? { ...subtask, title: title } : subtask));
    this.subtasksChange.emit(subtasks);
    this.editingIndex.set(null);
  }


  /**
   * Deletes a subtask.
   *
   * @param index - The index of the subtask.
   */
  deleteSubtask(index: number) {
    const subtasks = this.subtasks().filter((_, i) => i !== index);
    this.subtasksChange.emit(subtasks);
    this.editingIndex.set(null);
  }
}
