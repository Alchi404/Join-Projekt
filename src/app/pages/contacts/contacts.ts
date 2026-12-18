import { Component, inject, signal } from '@angular/core';
import { ContactsService } from '../../shared/services/contacts.service';
import { ToastService } from '../../shared/services/toast.service';
import { Contact, ContactDialogData } from '../../shared/interfaces/contact.interface';
import { DialogWrapper } from '../../shared/components/dialog-wrapper/dialog-wrapper';
import { ContactForm } from './contact-form/contact-form';
import { ContactList } from './contact-list/contact-list';
import { ContactDetail } from './contact-detail/contact-detail';
import { getColorByIndex, getInitials } from '../../shared/utils/utils.contact';

@Component({
  imports: [DialogWrapper, ContactForm, ContactList, ContactDetail],
  selector: 'app-contacts',
  styleUrls: ['./contacts.scss', './contact-dialog.scss'],
  templateUrl: './contacts.html',
})
export class Contacts {
  contacts = inject(ContactsService);
  toastService = inject(ToastService);

  allContacts = this.contacts.contactsArray;
  selectedContact = signal<Contact | null>(null);
  selectedDialog = signal<ContactDialogData | null>(null);
  contactInitials = getInitials;

  selectDialog(dialogData: ContactDialogData | null) {
    this.selectedDialog.set(dialogData);
  }

  closeDialog() {
    this.selectDialog(null);
  }

  closeContact() {
    this.selectedContact.set(null);
  }

  toggleSelected(contact: Contact) {
    if (this.selectedContact()) {
      this.selectedContact.set(null);
    } else {
      this.selectedContact.set(contact);
    }
  }

  async creatContact(contact: Contact) {
    contact.color = getColorByIndex(this.allContacts().length);
    const success = await this.contacts.addContact(contact);
    if (success) {
      this.toastService.show('Contact successfully created');
    }
  }

  async updateContact(contact: Contact) {
    const success = await this.contacts.updateContact(contact);
    this.selectedContact.set(contact);
    if (success) {
      this.toastService.show('Contact successfully updated');
    }
  }

  async deleteContact(contact: Contact | null | undefined) {
    if (!contact) return;
    const success = await this.contacts.deleteContact(contact.id!);
    this.closeContact();
    if (success) {
      this.toastService.show('Contact successfully deleted');
    }
  }
}