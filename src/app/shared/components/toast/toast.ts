import { Component, inject } from '@angular/core';
import { ToastService } from '../../services/toast.service';

/** Shows the current toast message. */
@Component({
  selector: 'app-toast',
  imports: [],
  templateUrl: './toast.html',
  styleUrl: './toast.scss',
})
export class Toast {
  toastService = inject(ToastService);
}
