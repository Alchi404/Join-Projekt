import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../shared/services/auth.service';

@Component({
  imports: [RouterLink],
  selector: 'app-header',
  styles: ``,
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

  toggleMenu() {
    this.menuOpen.set(!this.menuOpen());
  }

  closeMenu() {
    this.menuOpen.set(false)
  }

  outsideClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (!target.closest('.header__top-nav, .header__profile')) this.closeMenu();
  }

  async logout() {
    await this.authService.logout();
    this.router.navigate(['/login']);
  }
}