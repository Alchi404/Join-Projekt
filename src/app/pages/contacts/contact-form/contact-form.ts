import { Component, input, linkedSignal, output, signal } from '@angular/core';
import { Contact } from '../../../shared/interfaces/contact.interface';
import { form, FormField, required, pattern } from '@angular/forms/signals';

/** Form to create or edit a contact. */
@Component({
  imports: [FormField],
  selector: 'app-contact-form',
  styleUrl: './contact-form.scss',
  templateUrl: './contact-form.html',
})
export class ContactForm {
  contact = input<Contact | null>();
  delete = output<Contact | null | undefined>();
  update = output<Contact>();
  closeDialog = output();
  createContact = output<Contact>();

  emptyContact: Contact = {
    name: '',
    email: '',
    phone: '',
  };

  formContact = linkedSignal<Contact>(() => this.contact() ?? this.emptyContact);

  isSaving = signal(false);

  contactForm = form(this.formContact, (path) => {
    required(path.name, { message: 'Name is required' });
    pattern(path.name, /^[A-Za-zÄÖÜäöüß\s-]+$/, { message: 'Only letters are allowed' });
    pattern(path.name, /^\s*\S+(\s+\S+)+\s*$/, { message: 'Please enter first and last name' });
    required(path.email, { message: 'Email is required' });
    pattern(path.email, /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/, { message: 'Please enter a valid email address' });
    required(path.phone, { message: 'Phone is required' });
    pattern(path.phone, /^\+?[0-9\s]+$/, { message: 'Only numbers and one + at the start' });
    pattern(path.phone, /^\+?\s*([0-9]\s*){6,}$/, { message: 'Please enter at least 6 digits' });
  });


  /**
   * Validates the form and emits the new contact.
   */
  submitCreate() {
    if (this.isSaving()) return;
    if (this.contactForm().invalid()) {
      this.touchAll();
      return;
    }
    this.isSaving.set(true);
    this.createContact.emit(this.formContact());
    this.closeDialog.emit();
  }


  /**
   * Validates the form and emits the edited contact.
   */
  submitUpdate() {
    if (this.isSaving()) return;
    if (this.contactForm().invalid()) {
      this.touchAll();
      return;
    }
    this.isSaving.set(true);
    this.update.emit(this.formContact());
    this.closeDialog.emit();
  }


  /**
   * Marks all fields as touched to show the error messages.
   */
  touchAll() {
    this.contactForm.name().markAsTouched();
    this.contactForm.email().markAsTouched();
    this.contactForm.phone().markAsTouched();
  }
}
