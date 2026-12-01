import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { environment } from '../../../environments/environment';
import { Contact } from '../interfaces/contact.interface';

@Injectable({
  providedIn: 'root',
})
export class Contacts {
  supabase: SupabaseClient = createClient(environment.supabaseUrl, environment.supabaseKey);

  /**
   * Loads all contacts from Supabase, sorted alphabetically by name.
   * @returns {Promise<Contact[]>} List of contacts, or an empty list on error.
   */
  async getContacts(): Promise<Contact[]> {
    try {
      const { data, error } = await this.supabase.from('contacts').select('*').order('name');
      if (error) throw error;
      return data;
    } catch (error) {
      return [];
    }
  }
}