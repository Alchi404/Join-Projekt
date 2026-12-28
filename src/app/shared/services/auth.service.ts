import { Service, computed, inject, signal } from '@angular/core';
import { User } from '@supabase/supabase-js';
import { SupabaseService } from './supabase.service';
import { ContactsService } from './contacts.service';
import { LoginFields, SignupFields } from '../interfaces/auth.interface';
import { getColorByIndex, getInitials } from '../utils/utils.contact';

const GUEST_EMAIL = 'guest@guest.de';

@Service()
export class AuthService {
  supabase = inject(SupabaseService).client;
  contactsService = inject(ContactsService);
  currentUser = signal<User | null>(null);

  userName = computed(() => {
    const user = this.currentUser();
    if (!user || user.email === GUEST_EMAIL) return '';
    return user.user_metadata['name'] ?? '';
  });

  userInitials = computed(() => {
    const name = this.userName();
    return name ? getInitials(name) : 'G';
  });

  constructor() {
    this.isLoggedIn();
  }

  async login(cred: LoginFields): Promise<boolean> {
    try {
      const { data, error } = await this.supabase.auth.signInWithPassword({
        email: cred.email,
        password: cred.password,
      });
      if (error) throw error;
      this.currentUser.set(data.user);
      sessionStorage.removeItem('greetingShown');
      await this.contactsService.loadContacts();
      return true;
    } catch (error) {
      return false;
    }
  }

  async signup(fields: SignupFields): Promise<boolean> {
    try {
      const { error } = await this.supabase.auth.signUp({
        email: fields.email,
        password: fields.password,
        options: { data: { name: fields.name } },
      });
      if (error) throw error;
      await this.createOwnContact(fields);
      await this.logout();
      return true;
    } catch (error) {
      return false;
    }
  }

  async createOwnContact(fields: SignupFields) {
    const color = getColorByIndex(this.contactsService.contactsArray().length);
    await this.contactsService.addContact({
      name: fields.name,
      email: fields.email,
      phone: '',
      color: color,
    });
  }

  async logout(): Promise<void> {
    await this.supabase.auth.signOut();
    this.currentUser.set(null);
    sessionStorage.removeItem('greetingShown');
  }

  async isLoggedIn(): Promise<boolean> {
    const { data } = await this.supabase.auth.getSession();
    this.currentUser.set(data.session?.user ?? null);
    return data.session !== null;
  }
}