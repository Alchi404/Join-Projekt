import { Component, signal, inject } from '@angular/core';
import { LoginFields } from '../../../shared/interfaces/auth.interface';
import { form, required, pattern, FormField } from '@angular/forms/signals';
import { AuthService } from '../../../shared/services/auth.service';
import { Router } from '@angular/router';

@Component({
  imports: [FormField],
  selector: 'app-login-form',
  styleUrl: './login-form.scss',
  templateUrl: './login-form.html',
})
export class LoginForm {
  loginFailed = signal<boolean>(false);
  isloading = signal<boolean>(false);
  authService = inject(AuthService);
  router = inject(Router);

  emptyLogin: LoginFields = {
    email: '',
    password: '',
  };

  loginModel = signal<LoginFields>(this.emptyLogin);

  loginForm = form(this.loginModel, (path) => {
    required(path.email, { message: 'This field is required' });
    pattern(path.email, /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/, {
      message: 'Please enter a valid email address',
    });
    required(path.password, { message: 'Password is required' });
  });

  touchAll() {
    this.loginForm.email().markAsTouched();
    this.loginForm.password().markAsTouched();
  }

  async guestLogin() {
    if (this.isloading()) {
      return;
    }
    const guestLogin: LoginFields = {
      email: 'guest@guest.de',
      password: 'guestPassword',
    };
    const credentials = guestLogin;
    this.isloading.set(true);
    const success = await this.authService.login(credentials);
    if (success) {
      this.router.navigate(['/summary']);
      this.isloading.set(false);
    } else {
      this.isloading.set(false);
    }
  }

  async onSubmit(event: Event) {
    event.preventDefault();

    if (this.isloading()) return;
    if (this.loginForm().invalid()) {
      this.touchAll();
      return;
    }

    this.isloading.set(true);
    this.loginFailed.set(false);

    const credentials = this.loginModel;
    const success: boolean = await this.authService.login(credentials());

    if (success) {
      this.router.navigate(['/summary']);
      this.isloading.set(false);
    } else {
      this.loginFailed.set(true);
      this.isloading.set(false);
    }
  }
}
