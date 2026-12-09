import { Component, inject, signal } from '@angular/core';
import { ContactsService } from '../../shared/services/contacts.service';
import { Contact, ContactDialogData } from '../../shared/interfaces/contact.interface';
import { DialogWrapper } from '../../shared/components/dialog-wrapper/dialog-wrapper';
import { ContactForm } from './contact-form/contact-form';
import { getColorByIndex } from '../../shared/utils/utils.contact';

@Component({
  imports: [DialogWrapper, ContactForm],
  selector: 'app-contacts',
  styleUrl: './contacts.scss',
  templateUrl: './contacts.html',
})
export class Contacts {
  contacts = inject(ContactsService);

  allContacts = this.contacts.contactsArray;
  selectedContact = signal<Contact | null>(null);
  selectedDialog = signal<ContactDialogData | null>(null);
  menuOpen = signal(false);
  toastMessage = signal<string | null>(null);

  selectDialog(dialogData: ContactDialogData | null) {
    this.selectedDialog.set(dialogData);
  }

  closeDialog() {
    this.selectDialog(null);
  }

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

  toggleSelected(contact: Contact) {
    if (this.selectedContact()) {
      this.selectedContact.set(null);
      this.menuOpen.set(true)
    }  else {
      this.selectedContact.set(contact)
    }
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

  async creatContact(contact: Contact) {
    contact.color = getColorByIndex(this.allContacts().length);
    const success = await this.contacts.addContact(contact);
    if (success) {
      this.showToast('Contact successfully created');
    }
  }

  showToast(message: string) {
    this.toastMessage.set(message);
    setTimeout(() => this.toastMessage.set(null), 2000);
  }

  async updateContact(contact: Contact) {
    await this.contacts.updateContact(contact);
    this.selectedContact.set(contact);
  }

  async deleteContact(contact: Contact | null | undefined) {
    if (!contact) return;
    const success = await this.contacts.deleteContact(contact.id!);
    this.closeContact();
    if (success) {
      this.showToast('Contact successfully deleted');
    }
  }
}
