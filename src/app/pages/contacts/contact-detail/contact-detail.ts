import { Component, input, output, signal } from '@angular/core';
import { Contact } from '../../../shared/interfaces/contact.interface';
import { getInitials } from '../../../shared/utils/utils.contact';

@Component({
  selector: 'app-contact-detail',
  imports: [],
  templateUrl: './contact-detail.html',
  styleUrl: './contact-detail.scss',
})
export class ContactDetail {
  contact = input.required<Contact>();
  edit = output<Contact>();
  delete = output<Contact>();
  menuOpen = signal(false);
  contactInitials = getInitials;

  toggleMenu() {
    this.menuOpen.set(!this.menuOpen());
  }
}