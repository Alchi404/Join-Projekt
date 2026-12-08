import { Component, input, linkedSignal, output, signal } from '@angular/core';
import { Contact } from '../../../shared/interfaces/contact.interface';
import { form, FormField, debounce, required, pattern, email } from '@angular/forms/signals';
import { visibleError } from '../../../shared/utils/form-errors';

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
  createContact = output<Contact>();

  emptyContact: Contact = {
    name: '',
    email: '',
    phone: '',
  };

  formContact = linkedSignal<Contact>(() => this.contact() ?? this.emptyContact);

  isSaving = signal(false);

  contactForm = form(this.formContact, (path) => {
    debounce(path.name, 'blur');
    debounce(path.email, 'blur');
    debounce(path.phone, 'blur');
    required(path.name, { message: 'name is required' });
    pattern(path.name, /^[a-zA-ZäöüÄÖÜß\s]+[a-zA-ZäöüÄÖÜß\s]+$/, { message: 'only letters' });
    required(path.email, { message: 'email is required' });
    email(path.email, { message: 'put in a valid email' });
    required(path.phone, { message: 'phone is required' });
    pattern(path.phone, /^[^0-9]+$/, { message: 'only numbers' });
  });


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
