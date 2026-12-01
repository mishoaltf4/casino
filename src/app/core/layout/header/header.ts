import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LoginForm } from '../../../features/auth/login-form/login-form';
import { TranslatePipe } from '@ngx-translate/core';
import { LanguageSwitcher } from './language-switcher/language-switcher';
import { MainNav } from './main-nav/main-nav';

@Component({
  selector: 'app-header',
  imports: [RouterLink, LoginForm, LanguageSwitcher, MainNav, TranslatePipe],
  templateUrl: './header.html',
  host: { class: 'sticky top-0 z-40 block bg-surface-raised' },
})
export class Header {}
