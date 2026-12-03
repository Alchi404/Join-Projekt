import { Injectable, signal } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { environment } from '../../../environments/environment';
import { Contact } from '../interfaces/contact.interface';

@Injectable({
  providedIn: 'root',
})
export class ContactsService {
  supabase: SupabaseClient = createClient(environment.supabaseUrl, environment.supabaseKey);

  contactsArray = signal<Contact[]>([])

  constructor(){
    this.loadContacts()
  }

  async loadContacts(): Promise<void>{
    try {
      const { data, error } = await this.supabase.from('contacts').select('*').order('name');
      if (error) throw error;
      if(!error) {
        this.contactsArray.set(data)
      }
    } catch (error) {
      console.log("Failed loading data from database: ",error)
    }
  }
}
