import { Service } from '@angular/core';
import { AuthClient, GoTrueClient } from '@supabase/auth-js';
import { environment } from '../../../environments/environment';

@Service()
export class SupabaseAuth {
  readonly client: GoTrueClient;

  constructor() {
    this.client = new AuthClient({
      url: environment.supabase.url + ':' + environment.supabase.port,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true,
    })
  }
}
