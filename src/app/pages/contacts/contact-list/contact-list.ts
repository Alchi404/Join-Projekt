import { Component, input, output } from '@angular/core';
import { Contact } from '../../../shared/interfaces/contact.interface';
import { Avatar } from '../../../shared/components/avatar/avatar';

/** Alphabetical list of all contacts. */
@Component({
  selector: 'app-contact-list',
  imports: [Avatar],
  templateUrl: './contact-list.html',
  styleUrl: './contact-list.scss',
})
export class ContactList {
  contacts = input.required<Contact[]>();
  selectedId = input<number | undefined>();
  contactClick = output<Contact>();
  addClick = output();


  /**
   * Checks if a contact starts with a different letter than the one before.
   *
   * @param index - The index of the contact in the list.
   * @returns True if a new letter group starts.
   */
  isNewLetter(index: number): boolean {
    if (index === 0) return true;
    const current = this.contacts()[index].name[0].toUpperCase();
    const previous = this.contacts()[index - 1].name[0].toUpperCase();
    return current !== previous;
  }
}
