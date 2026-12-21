import { Component, signal } from '@angular/core';
import { SignupForm } from './signup-form/signup-form';
import { LoginForm } from './login-form/login-form';

@Component({
  imports: [SignupForm, LoginForm],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  selectedSignup = signal(false);
}
