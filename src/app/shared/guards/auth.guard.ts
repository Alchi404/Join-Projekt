import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';


/**
 * Redirects visitors who are not logged in to the login page.
 *
 * @returns True or a redirect to /login.
 */
export const authGuard: CanActivateFn = async () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const loggedIn = await authService.isLoggedIn();
  return loggedIn ? true : router.createUrlTree(['/login']);
};
