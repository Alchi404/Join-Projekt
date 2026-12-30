import { Component, inject, output, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { form, FormField, minLength, pattern, required, validate } from '@angular/forms/signals';
import { SignupFields } from '../../../shared/interfaces/auth.interface';
import { AuthService } from '../../../shared/services/auth.service';
import { ToastService } from '../../../shared/services/toast.service';

/** Sign up form with validation and privacy policy checkbox. */
@Component({
  imports: [FormField, RouterLink],
  selector: 'app-signup-form',
  styleUrl: './signup-form.scss',
  templateUrl: './signup-form.html',
})
export class SignupForm {
  authService = inject(AuthService);
  toastService = inject(ToastService);
  signedUp = output();
  back = output();
  isLoading = signal(false);
  signupFailed = signal(false);
  policyAccepted = signal(false);
  showPassword = signal(false);
  showConfirmedPassword = signal(false);

  signupModel = signal<SignupFields>({
    name: '',
    email: '',
    password: '',
    confirmedPassword: '',
  });

  signupForm = form(this.signupModel, (path) => {
    required(path.name, { message: 'This field is required' });
    pattern(path.name, /^\s*\S+(\s+\S+)+\s*$/, { message: 'Please enter first and last name' });
    required(path.email, { message: 'This field is required' });
    pattern(path.email, /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/, { message: 'Please enter a valid email address' });
    required(path.password, { message: 'This field is required' });
    minLength(path.password, 6, { message: 'Password needs at least 6 characters' });
    required(path.confirmedPassword, { message: 'This field is required' });
    validate(path.confirmedPassword, ({ value }) => {
      if (value() !== this.signupModel().password) {
        return { kind: 'mismatch', message: "Your passwords don't match. Please try again." };
      }
      return null;
    });
  });

  /**
   * Checks or unchecks the privacy policy checkbox.
   */
  togglePolicy() {
    this.policyAccepted.set(!this.policyAccepted());
  }

  /**
   * Shows or hides the password.
   */
  togglePassword() {
    this.showPassword.set(!this.showPassword());
  }

  /**
   * Shows or hides the confirmed password.
   */
  toggleConfirmedPassword() {
    this.showConfirmedPassword.set(!this.showConfirmedPassword());
  }

  /**
   * Creates the account, shows a toast and returns to the login form.
   *
   * @param event - The submit event of the form.
   */
  async onSubmit(event: Event) {
    event.preventDefault();
    if (this.isLoading() || this.signupForm().invalid() || !this.policyAccepted()) return;
    this.isLoading.set(true);
    this.signupFailed.set(false);
    const success = await this.authService.signup(this.signupModel());
    this.isLoading.set(false);
    if (!success) {
      this.signupFailed.set(true);
      return;
    }
    this.toastService.show('You Signed Up successfully');
    this.signedUp.emit();
  }
}