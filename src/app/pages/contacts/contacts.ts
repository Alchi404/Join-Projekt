import { Component, inject, signal } from '@angular/core';
import { ContactsService } from '../../shared/services/contacts.service';
import { ToastService } from '../../shared/services/toast.service';
import { Contact, ContactDialogData } from '../../shared/interfaces/contact.interface';
import { DialogWrapper } from '../../shared/components/dialog-wrapper/dialog-wrapper';
import { ContactForm } from './contact-form/contact-form';
import { ContactList } from './contact-list/contact-list';
import { ContactDetail } from './contact-detail/contact-detail';
import { getColorByIndex, getInitials } from '../../shared/utils/utils.contact';

/** Contacts page with list, detail view and dialogs. */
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


  /**
   * Opens a contact dialog or closes it with null.
   *
   * @param dialogData - The data of the dialog.
   */
  selectDialog(dialogData: ContactDialogData | null) {
    this.selectedDialog.set(dialogData);
  }


  /**
   * Closes the contact dialog.
   */
  closeDialog() {
    this.selectDialog(null);
  }


  /**
   * Closes the detail view of the contact.
   */
  closeContact() {
    this.selectedContact.set(null);
  }


  /**
   * Opens the clicked contact or closes the open one.
   *
   * @param contact - The clicked contact.
   */
  toggleSelected(contact: Contact) {
    if (this.selectedContact()) {
      this.selectedContact.set(null);
    } else {
      this.selectedContact.set(contact);
    }
  }


  /**
   * Saves a new contact with a color and shows a toast.
   *
   * @param contact - The new contact.
   */
  async createContact(contact: Contact) {
    contact.color = getColorByIndex(this.allContacts().length);
    const success = await this.contacts.addContact(contact);
    if (success) {
      this.toastService.show('Contact successfully created');
    }
  }


  /**
   * Saves the edited contact and shows a toast.
   *
   * @param contact - The edited contact.
   */
  async updateContact(contact: Contact) {
    const success = await this.contacts.updateContact(contact);
    this.selectedContact.set(contact);
    if (success) {
      this.toastService.show('Contact successfully updated');
    }
  }


  /**
   * Deletes a contact and shows a toast.
   *
   * @param contact - The contact to delete.
   */
  async deleteContact(contact: Contact | null | undefined) {
    if (!contact) return;
    const success = await this.contacts.deleteContact(contact.id!);
    this.closeContact();
    if (success) {
      this.toastService.show('Contact successfully deleted');
    }
  }
}
