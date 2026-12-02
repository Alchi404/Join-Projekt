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

  allContacts = this.contacts.contactsArray;
  
  isNewLetter(index: number): boolean{
    if(index === 0) return true;
    const current = this.allContacts()[index].name[0].toUpperCase();
    const previous = this.allContacts()[index - 1].name[0].toUpperCase();
    return current !== previous;
  }
}
