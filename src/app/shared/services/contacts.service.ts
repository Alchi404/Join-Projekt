import { Injectable, signal } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { environment } from '../../../environments/environment';
import { Contact } from '../interfaces/contact.interface';

@Injectable({
  providedIn: 'root',
})
export class ContactsService {
  supabase: SupabaseClient = createClient(environment.supabaseUrl, environment.supabaseKey);

  contactsArray = signal<Contact[]>([]);

  constructor() {
    this.loadContacts();
  }

  async loadContacts(): Promise<void> {
    try {
      const { data, error } = await this.supabase.from('contacts').select('*').order('name');
      if (error) throw error;
      if (!error) {
        this.contactsArray.set(data);
      }
    } catch (error) {
      console.log('Failed loading data from database: ', error);
    }
  }

  //return true und false habe ich hinzugefügt damit wir dem user anzeigen können ob es geklappt hat oder nicht.
  async addContact(contact: Omit<Contact, 'id'>): Promise<boolean> {
    try {
      const { error } = await this.supabase.from('contacts').insert(contact);
      if (error) throw error;
      await this.loadContacts();
      return true;
    } catch (error) {
      console.log('Failed uploading data into database: ', error);
      return false;
    }
  }

  async updateContact(contact: Contact): Promise<void> {
    try {
      const { error } = await this.supabase
        .from('contacts')
        .update({ name: contact.name, email: contact.email, phone: contact.phone })
        .eq('id', contact.id);
      if (error) throw error;
      await this.loadContacts();
    } catch (error) {
      console.log('Failed uploading data into database: ', error);
    }
  }
  
  async deleteContact(id: number): Promise<boolean> {
    try {
      const { error } = await this.supabase.from('contacts').delete().eq('id', id);
      if (error) throw error;
      await this.loadContacts();
      return true;
    } catch (error) {
      console.log('Failed deleting data from database: ', error);
      return false;
    }
  }
}
