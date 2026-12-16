import { Component, computed, inject, input, output, signal } from '@angular/core';
import { Contact } from '../../../interfaces/contact.interface';
import { ContactsService } from '../../../services/contacts.service';
import { Avatar } from '../../avatar/avatar';

@Component({
  selector: 'app-contact-select',
  imports: [Avatar],
  templateUrl: './contact-select.html',
  styleUrl: './contact-select.scss',
})
export class ContactSelect {
  contactsService = inject(ContactsService);
  selectedIds = input.required<number[]>();
  selectedIdsChange = output<number[]>();
  dropdownOpen = signal(false);

  assignedContacts = computed(() => {
    const ids = this.selectedIds();
    return this.contactsService.contactsArray().filter((contact) => ids.includes(contact.id ?? 0));
  });

  toggleDropdown() {
    this.dropdownOpen.set(!this.dropdownOpen());
  }

  isAssigned(contact: Contact): boolean {
    return this.selectedIds().includes(contact.id ?? 0);
  }

  toggleContact(contact: Contact) {
    const id = contact.id ?? 0;
    const ids = this.selectedIds();
    const newIds = this.isAssigned(contact) ? ids.filter((contactId) => contactId !== id) : [...ids, id];
    this.selectedIdsChange.emit(newIds);
  }
}