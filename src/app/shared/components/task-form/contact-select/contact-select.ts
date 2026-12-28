import { Component, ElementRef, computed, inject, input, output, signal } from '@angular/core';
import { Contact } from '../../../interfaces/contact.interface';
import { ContactsService } from '../../../services/contacts.service';
import { Avatar } from '../../avatar/avatar';

/** Dropdown to assign contacts to a task. */
@Component({
  selector: 'app-contact-select',
  imports: [Avatar],
  templateUrl: './contact-select.html',
  styleUrl: './contact-select.scss',
  host: { '(document:click)': 'closeOnOutsideClick($event)' },
})
export class ContactSelect {
  contactsService = inject(ContactsService);
  elementRef = inject(ElementRef);
  selectedIds = input.required<number[]>();
  selectedIdsChange = output<number[]>();
  dropdownOpen = signal(false);

  /** All contacts that are assigned to the task. */
  assignedContacts = computed(() => {
    const ids = this.selectedIds();
    return this.contactsService.contactsArray().filter((contact) => ids.includes(contact.id ?? 0));
  });

  /** The first three assigned contacts. */
  visibleContacts = computed(() => this.assignedContacts().slice(0, 3));

  /** Number of assigned contacts that are not shown. */
  hiddenCount = computed(() => this.assignedContacts().length - 3);


  /**
   * Opens or closes the dropdown.
   */
  toggleDropdown() {
    this.dropdownOpen.set(!this.dropdownOpen());
  }


  /**
   * Closes the dropdown when the user clicks outside of it.
   *
   * @param event - The click event of the document.
   */
  closeOnOutsideClick(event: MouseEvent) {
    if (!this.dropdownOpen()) return;
    if (this.elementRef.nativeElement.contains(event.target)) return;
    this.dropdownOpen.set(false);
  }


  /**
   * Checks if a contact is assigned.
   *
   * @param contact - The contact to check.
   * @returns True if the contact is assigned.
   */
  isAssigned(contact: Contact): boolean {
    return this.selectedIds().includes(contact.id ?? 0);
  }


  /**
   * Assigns or unassigns a contact.
   *
   * @param contact - The clicked contact.
   */
  toggleContact(contact: Contact) {
    const id = contact.id ?? 0;
    const ids = this.selectedIds();
    const newIds = this.isAssigned(contact) ? ids.filter((contactId) => contactId !== id) : [...ids, id];
    this.selectedIdsChange.emit(newIds);
  }
}
