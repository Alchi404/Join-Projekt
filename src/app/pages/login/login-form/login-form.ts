import { Component, signal, inject } from '@angular/core';
import { LoginFields } from '../../../shared/interfaces/auth.interface';
import { form, required, pattern, FormField } from '@angular/forms/signals';
import { AuthService } from '../../../shared/services/auth.service';
import { Router } from '@angular/router';

/** Login form with normal and guest login. */
@Component({
  imports: [FormField],
  selector: 'app-login-form',
  styleUrl: './login-form.scss',
  templateUrl: './login-form.html',
})
export class LoginForm {
  loginFailed = signal<boolean>(false);
  isLoading = signal<boolean>(false);
  showPassword = signal(false);
  authService = inject(AuthService);
  router = inject(Router);

  emptyLogin: LoginFields = {
    email: '',
    password: '',
  };

  guestCredentials: LoginFields = {
    email: 'guest@guest.de',
    password: 'guestPassword',
  };

  loginModel = signal<LoginFields>(this.emptyLogin);

  loginForm = form(this.loginModel, (path) => {
    required(path.email, { message: 'This field is required' });
    pattern(path.email, /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/, {
      message: 'Please enter a valid email address',
    });
    required(path.password, { message: 'Password is required' });
  });

  /**
   * Shows or hides the password.
   */
  togglePassword() {
    this.showPassword.set(!this.showPassword());
  }

  /**
   * Marks all fields as touched to show the error messages.
   */
  touchAll() {
    this.loginForm.email().markAsTouched();
    this.loginForm.password().markAsTouched();
  }

  /**
   * Logs in with the guest account.
   */
  async guestLogin() {
    if (this.isLoading()) return;
    await this.loginAndNavigate(this.guestCredentials);
  }

  /**
   * Validates the form and logs the user in.
   *
   * @param event - The submit event of the form.
   */
  async onSubmit(event: Event) {
    event.preventDefault();
    if (this.isLoading()) return;
    if (this.loginForm().invalid()) {
      this.touchAll();
      return;
    }
    this.loginFailed.set(false);
    const success = await this.loginAndNavigate(this.loginModel());
    this.loginFailed.set(!success);
  }

  /**
   * Logs in and navigates to the summary on success.
   *
   * @param credentials - Email and password.
   * @returns True if the login was successful.
   */
  async loginAndNavigate(credentials: LoginFields): Promise<boolean> {
    this.isLoading.set(true);
    const success = await this.authService.login(credentials);
    if (success) this.router.navigate(['/summary']);
    this.isLoading.set(false);
    return success;
  }
}