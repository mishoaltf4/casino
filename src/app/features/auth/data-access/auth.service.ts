import { Service, signal } from '@angular/core';

export interface LoginCredentials {
  readonly username: string;
  readonly password: string;
}

/**
 * Auth state for the app.
 * TODO(backend): replace the stub in `login` with the real API call.
 */
@Service()
export class AuthService {
  private readonly authenticated = signal(false);

  readonly isAuthenticated = this.authenticated.asReadonly();

  async login(credentials: LoginCredentials): Promise<void> {
    void credentials;
  }
}
