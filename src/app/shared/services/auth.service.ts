import { Service, computed, inject, signal } from '@angular/core';
import { User } from '@supabase/supabase-js';
import { SupabaseService } from './supabase.service';
import { ContactsService } from './contacts.service';
import { LoginFields, SignupFields } from '../interfaces/auth.interface';
import { getColorByIndex, getInitials } from '../utils/utils.contact';

const GUEST_EMAIL = 'guest@guest.de';

/** Handles login, sign up, logout and the current user. */
@Service()
export class AuthService {
  supabase = inject(SupabaseService).client;
  contactsService = inject(ContactsService);
  currentUser = signal<User | null>(null);

  /** Name of the logged in user. Empty for the guest. */
  userName = computed(() => {
    const user = this.currentUser();
    if (!user || user.email === GUEST_EMAIL) return '';
    return user.user_metadata['name'] ?? '';
  });

  /** Initials of the user, or G for the guest. */
  userInitials = computed(() => {
    const name = this.userName();
    return name ? getInitials(name) : 'G';
  });


  /**
   * Loads the session when the app starts.
   */
  constructor() {
    this.isLoggedIn();
  }


  /**
   * Logs in with email and password.
   *
   * @param cred - Email and password.
   * @returns True if the login was successful.
   */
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


  /**
   * Creates an account and the own contact, then logs out again.
   *
   * @param fields - Values of the sign up form.
   * @returns True if the sign up was successful.
   */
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


  /**
   * Adds the new user to the contact list.
   *
   * @param fields - Values of the sign up form.
   */
  async createOwnContact(fields: SignupFields) {
    const color = getColorByIndex(this.contactsService.contactsArray().length);
    await this.contactsService.addContact({
      name: fields.name,
      email: fields.email,
      phone: '',
      color: color,
    });
  }


  /**
   * Logs the user out and resets the greeting.
   */
  async logout(): Promise<void> {
    await this.supabase.auth.signOut();
    this.currentUser.set(null);
    sessionStorage.removeItem('greetingShown');
  }


  /**
   * Checks if a session exists and stores the user.
   *
   * @returns True if the user is logged in.
   */
  async isLoggedIn(): Promise<boolean> {
    const { data } = await this.supabase.auth.getSession();
    this.currentUser.set(data.session?.user ?? null);
    return data.session !== null;
  }
}
