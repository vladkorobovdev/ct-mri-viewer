import { inject, Service, signal } from '@angular/core';
import { SupabaseAuth } from '../supabase-auth/supabase-auth';
import { metadata } from '@angular/forms/signals';

@Service()
export class Auth {
  private supabase: SupabaseAuth = inject(SupabaseAuth);
  // readonly currentUser = signal<User | null>(null);
  // TODO: create User model
  constructor() {
    this.supabase.client.onAuthStateChange((_event, session) => {
      // this.currentUser.set(session?.user ?? null);
    })
  }

  async signUp(email: string, password: string) {
    const { data, error } = await this.supabase.client.signUp({
      email,
      password,
      options: { data: metadata }
    });
    if (error) throw error;
    return data;
  }

  async signIn(email: string, password: string) {
    const { data, error } = await this.supabase.client.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  }

  async signOut() {
    const { error } = await this.supabase.client.signOut();
    if (error) throw error;
  }

  async getAccessToken(): Promise<string | null> {
    const { data } = await this.supabase.client.getSession();
    return data.session?.access_token ?? null;
  }
}
