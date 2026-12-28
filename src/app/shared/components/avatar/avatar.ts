import { Component, computed, input } from '@angular/core';
import { getInitials } from '../../utils/utils.contact';

/** Round avatar with the initials of a contact. */
@Component({
  selector: 'app-avatar',
  imports: [],
  templateUrl: './avatar.html',
  styleUrl: './avatar.scss',
})
export class Avatar {
  name = input.required<string>();
  color = input<string | undefined>('#2a3647');
  size = input<'small' | 'medium'>('medium');

  initials = computed(() => getInitials(this.name()));
}
