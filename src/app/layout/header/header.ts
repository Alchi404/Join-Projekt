import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../shared/services/auth.service';

/** Top header with help link and user menu. */
@Component({
  imports: [RouterLink],
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrl: './header.scss',
  host: {
    '(document:keydown.escape)': 'closeMenu()',
    '(document:click)': 'outsideClick($event)',
  }
})
export class Header {
  authService = inject(AuthService);
  router = inject(Router);

  menuOpen = signal(false);


  /**
   * Opens or closes the user menu.
   */
  toggleMenu() {
    this.menuOpen.set(!this.menuOpen());
  }


  /**
   * Closes the user menu.
   */
  closeMenu() {
    this.menuOpen.set(false);
  }


  /**
   * Closes the user menu when the user clicks outside of it.
   *
   * @param event - The click event of the document.
   */
  outsideClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (!target.closest('.header__top-nav, .header__profile')) this.closeMenu();
  }


  /**
   * Logs the user out and navigates to the login page.
   */
  async logout() {
    await this.authService.logout();
    this.router.navigate(['/login']);
  }
}
