import { Component, inject } from '@angular/core';
import { ContactsService } from '../../shared/services/contacts.service';

@Component({
  imports: [],
  selector: 'app-contacts',
  styles: ``,
  templateUrl: './contacts.html',
})
export class Contacts {
  contacts = inject(ContactsService);

  allContacts = this.contacts.contactsArray
}
