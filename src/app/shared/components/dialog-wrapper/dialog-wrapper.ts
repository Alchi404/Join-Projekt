import { Component, output, input, ElementRef, viewChild, afterNextRender, signal, inject, DestroyRef } from '@angular/core';

/** Modal dialog with open and close animation. */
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


  /**
   * Opens the dialog after rendering and locks the page scroll.
   */
  constructor() {
    afterNextRender(() => {
      this.lockScroll();
      this.dialog().nativeElement.showModal();
    });
    inject(DestroyRef).onDestroy(() => this.unlockScroll());
  }


  /**
   * Prevents the page in the background from scrolling.
   */
  lockScroll() {
    this.scrollPosition = window.scrollY;
    document.body.style.position = 'fixed';
    document.body.style.top = `-${this.scrollPosition}px`;
    document.body.style.width = '100%';
  }


  /**
   * Allows scrolling again and restores the scroll position.
   */
  unlockScroll() {
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.width = '';
    window.scrollTo({ top: this.scrollPosition, behavior: 'instant' });
  }


  /**
   * Closes the dialog when the backdrop is clicked.
   *
   * @param event - The click event.
   */
  onClickDialog(event: Event) {
    const target = event.target;
    if (target === this.dialog().nativeElement) {
      this.close();
    }
  }


  /**
   * Closes the dialog with animation when Escape is pressed.
   *
   * @param event - The cancel event.
   */
  onCancel(event: Event) {
    event.preventDefault();
    this.close();
  }


  /**
   * Starts the close animation.
   */
  close() {
    if (this.closing()) return;
    this.closing.set(true);
  }


  /**
   * Informs the parent when the close animation is finished.
   *
   * @param event - The animation event.
   */
  onAnimationEnd(event: AnimationEvent) {
    const isDialogItself = event.target === this.dialog().nativeElement && !event.pseudoElement;
    if (this.closing() && isDialogItself) {
      this.closeDialogWrapper.emit();
    }
  }
}
