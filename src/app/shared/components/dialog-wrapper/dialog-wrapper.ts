import { Component, output, ElementRef, viewChild, afterNextRender } from '@angular/core';

@Component({
  imports: [],
  selector: 'dialog-wrapper',
  styleUrl: './dialog-wrapper.scss',
  templateUrl: './dialog-wrapper.html',
  host: {
    '(document:keydown.escape)': 'closeDialogEsc.emit()',
  },
})
export class DialogWrapper {
  readonly closeDialogEsc = output();
  readonly closeDialogOutside = output();

  onDialogClick(event: MouseEvent) {
    if (event.target === event.currentTarget) {
      this.closeDialogOutside.emit();
    }
  }

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    afterNextRender(() => {
      this.dialog().nativeElement.showModal();
    });
  }
}
