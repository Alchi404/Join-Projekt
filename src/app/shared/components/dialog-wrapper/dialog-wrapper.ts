import { Component, output, input, ElementRef, viewChild, afterNextRender, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'dialog-wrapper',
  styleUrl: './dialog-wrapper.scss',
  templateUrl: './dialog-wrapper.html',
})
export class DialogWrapper {
  readonly small = input(false);
  readonly light = input(false);
  readonly closeDialogWrapper = output();
  readonly closing = signal<boolean>(false);

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    afterNextRender(() => {
      this.dialog().nativeElement.showModal();
    });
  }

  onClickDialog(event: Event) {
    const target = event.target;
    if (target === this.dialog().nativeElement) {
      this.close()
    }
  }

  onCancel(event: Event) {
    event.preventDefault();
    this.close();
  }

  close() {
    if (this.closing()) return;
    this.closing.set(true);
  }

  onAnimationEnd(event: AnimationEvent) {
    const isDialogItself = event.target === this.dialog().nativeElement && !event.pseudoElement;

    if (this.closing() && isDialogItself) {
      this.closeDialogWrapper.emit();
    }
  }
}
