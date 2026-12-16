import { Injectable, signal } from '@angular/core';

@Injectable({
    providedIn: 'root',
})
export class ToastService {
    message = signal<string | null>(null);
    private timeoutId?: number;

    show(message: string) {
        window.clearTimeout(this.timeoutId);
        this.message.set(message);
        this.timeoutId = window.setTimeout(() => this.message.set(null), 2000);
    }
}