import { Service, computed, inject, signal } from '@angular/core';
import { User } from '@supabase/supabase-js';
import { SupabaseService } from './supabase.service';
import { LoginFields } from '../interfaces/auth.interface';
import { getInitials } from '../utils/utils.contact';

const GUEST_EMAIL = 'guest@guest.de';

@Service()
export class AuthService {
  supabase = inject(SupabaseService).client;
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

  async login(cred: LoginFields): Promise<boolean> {
    try {
      const { data, error } = await this.supabase.auth.signInWithPassword({
        email: cred.email,
        password: cred.password,
      });
      if (error) throw error;
      this.currentUser.set(data.user);
      sessionStorage.removeItem('greetingShown');
      return true;
    } catch (error) {
      return false;
    }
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