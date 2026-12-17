import { Injectable, signal } from '@angular/core';

@Injectable({
    providedIn: 'root',
})
export class ToastService {
    message = signal<string | null>(null);
    icon = signal<string | null>(null);
    centered = signal(false);
    private timeoutId?: number;

    show(message: string, icon: string | null = null, centered = false) {
        window.clearTimeout(this.timeoutId);
        this.message.set(message);
        this.icon.set(icon);
        this.centered.set(centered);
        this.timeoutId = window.setTimeout(() => this.message.set(null), 2000);
    }
}