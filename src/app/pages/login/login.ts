import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SignupForm } from './signup-form/signup-form';
import { LoginForm } from './login-form/login-form';

/** Login page that switches between login and sign up form. */
@Component({
  imports: [SignupForm, LoginForm, RouterLink],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  selectedSignup = signal(false);
}
