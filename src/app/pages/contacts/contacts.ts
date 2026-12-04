import { Component, inject, signal } from '@angular/core';
import { ContactsService } from '../../shared/services/contacts.service';
import { Contact } from '../../shared/interfaces/contact.interface';

@Component({
  imports: [],
  selector: 'app-contacts',
  styleUrl: './contacts.scss',
  templateUrl: './contacts.html',
})
export class Contacts {
  contacts = inject(ContactsService);

  allContacts = this.contacts.contactsArray;
  selectedContact = signal<Contact | null>(null);
  menuOpen = signal(false);

  selectContact(contact: Contact) {
    this.selectedContact.set(contact);
    this.menuOpen.set(false);
  }

  closeContact() {
    this.selectedContact.set(null);
    this.menuOpen.set(false);
  }

  toggleMenu() {
    this.menuOpen.set(!this.menuOpen());
  }

  isNewLetter(index: number): boolean {
    if (index === 0) return true;
    const current = this.allContacts()[index].name[0].toUpperCase();
    const previous = this.allContacts()[index - 1].name[0].toUpperCase();
    return current !== previous;
  }

  getInitials(name: string): string {
    const parts = name.split(' ');
    const first = parts[0][0];
    const last = parts[parts.length - 1][0];
    return (first + last).toUpperCase();
  }
}