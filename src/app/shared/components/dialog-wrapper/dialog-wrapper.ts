import { Component, output, ElementRef, viewChild, afterNextRender } from '@angular/core';

@Component({
  imports: [],
  selector: 'dialog-wrapper',
  styles: ``,
  templateUrl: './dialog-wrapper.html',
  host: {
    '(document:keydown.escape)': 'closeDialogEsc.emit()',
  },
})
export class DialogWrapper {
  readonly closeDialogEsc = output();

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    afterNextRender(() => {
      this.dialog().nativeElement.showModal();
    });
  }
}
