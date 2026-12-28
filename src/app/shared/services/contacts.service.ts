import { Injectable, inject, signal } from '@angular/core';
import { SupabaseService } from './supabase.service';
import { Contact } from '../interfaces/contact.interface';

/** Loads and saves contacts in Supabase. */
@Injectable({
  providedIn: 'root',
})
export class ContactsService {
  supabase = inject(SupabaseService).client;

  contactsArray = signal<Contact[]>([]);


  /**
   * Loads the contacts when the service is created.
   */
  constructor() {
    this.loadContacts();
  }


  /**
   * Loads all contacts sorted by name.
   */
  async loadContacts(): Promise<void> {
    try {
      const { data, error } = await this.supabase.from('contacts').select('*').order('name');
      if (error) throw error;
      this.contactsArray.set(data);
    } catch (error) {
      this.contactsArray.set([]);
    }
  }


  /**
   * Saves a new contact.
   *
   * @param contact - The new contact.
   * @returns True if it was saved.
   */
  async addContact(contact: Omit<Contact, 'id'>): Promise<boolean> {
    try {
      const { error } = await this.supabase.from('contacts').insert(contact);
      if (error) throw error;
      await this.loadContacts();
      return true;
    } catch (error) {
      return false;
    }
  }


  /**
   * Updates name, email and phone of a contact.
   *
   * @param contact - The edited contact.
   * @returns True if it was saved.
   */
  async updateContact(contact: Contact): Promise<boolean> {
    try {
      const { error } = await this.supabase
        .from('contacts')
        .update({ name: contact.name, email: contact.email, phone: contact.phone })
        .eq('id', contact.id);
      if (error) throw error;
      await this.loadContacts();
      return true;
    } catch (error) {
      return false;
    }
  }


  /**
   * Deletes a contact.
   *
   * @param id - The id of the contact.
   * @returns True if it was deleted.
   */
  async deleteContact(id: number): Promise<boolean> {
    try {
      const { error } = await this.supabase.from('contacts').delete().eq('id', id);
      if (error) throw error;
      await this.loadContacts();
      return true;
    } catch (error) {
      return false;
    }
  }
}
