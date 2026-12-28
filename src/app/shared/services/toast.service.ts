import { Injectable, signal } from '@angular/core';

/** Shows short messages to the user. */
@Injectable({
  providedIn: 'root',
})
export class ToastService {
  message = signal<string | null>(null);
  icon = signal<string | null>(null);
  centered = signal(false);
  private timeoutId?: number;


  /**
   * Shows a toast for two seconds.
   *
   * @param message - The text of the toast.
   * @param icon - Optional icon behind the text.
   * @param centered - Shows the toast in the middle of the screen.
   */
  show(message: string, icon: string | null = null, centered = false) {
    window.clearTimeout(this.timeoutId);
    this.message.set(message);
    this.icon.set(icon);
    this.centered.set(centered);
    this.timeoutId = window.setTimeout(() => this.message.set(null), 2000);
  }
}
