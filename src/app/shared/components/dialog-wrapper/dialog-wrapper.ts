import { Component, output, input, ElementRef, viewChild, afterNextRender, signal, inject, DestroyRef } from '@angular/core';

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
  private scrollPosition = 0;

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    afterNextRender(() => {
      this.lockScroll();
      this.dialog().nativeElement.showModal();
    });
    inject(DestroyRef).onDestroy(() => this.unlockScroll());
  }

  lockScroll() {
    this.scrollPosition = window.scrollY;
    document.body.style.position = 'fixed';
    document.body.style.top = `-${this.scrollPosition}px`;
    document.body.style.width = '100%';
  }

  unlockScroll() {
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.width = '';
    window.scrollTo({ top: this.scrollPosition, behavior: 'instant' });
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