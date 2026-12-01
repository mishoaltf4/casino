import { Component, inject, signal } from '@angular/core';
import { FormField, FormRoot, form, required } from '@angular/forms/signals';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { Icon } from '../../../shared/ui/icon/icon';
import { AuthService, LoginCredentials } from '../data-access/auth.service';

@Component({
  selector: 'app-login-form',
  imports: [FormField, FormRoot, RouterLink, Icon, TranslatePipe],
  templateUrl: './login-form.html',
})
export class LoginForm {
  private readonly auth = inject(AuthService);

  protected readonly model = signal<LoginCredentials>({ username: '', password: '' });
  protected readonly passwordVisible = signal(false);

  protected readonly loginForm = form(
    this.model,
    (path) => {
      // Error text is resolved in the template from `header.auth.errors.<kind>`.
      required(path.username);
      required(path.password);
    },
    {
      submission: {
        action: async (field) => {
          await this.auth.login(field().value());
          return undefined;
        },
      },
    },
  );

  protected togglePasswordVisibility(): void {
    this.passwordVisible.update((visible) => !visible);
  }
}
