import { Component, input, linkedSignal, output, signal } from '@angular/core';
import { Contact } from '../../../shared/interfaces/contact.interface';
import { form, FormField } from '@angular/forms/signals';
@Component({
  imports: [FormField],
  selector: 'app-contact-form',
  styleUrl: './contact-form.scss',
  templateUrl: './contact-form.html',
})
export class ContactForm {
  contact = input<Contact | null>();
  newContact = output<Contact>();
  delete = output<Contact | null | undefined>();
  update = output<Contact>();
  closeDialog = output();
  createContact = output<Contact>()

  emptyContact: Contact = {
    name: '',
    email: '',
    phone: '',
  };

  formContact = linkedSignal<Contact>(() => this.contact() ?? this.emptyContact);

  contactForm = form(this.formContact);

  isSaving = signal(false);

  submitCreate() {
    if (this.isSaving()) return;
    this.isSaving.set(true);
    this.createContact.emit(this.formContact());
    this.closeDialog.emit();
  }

  submitUpdate() {
    if (this.isSaving()) return;
    this.isSaving.set(true);
    this.update.emit(this.formContact());
    this.closeDialog.emit();
  }
}
