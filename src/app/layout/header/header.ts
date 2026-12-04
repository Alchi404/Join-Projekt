import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-header',
  styles: ``,
  templateUrl: './header.html',
  styleUrl:'./header.scss',
  host:{
    '(document:keydown.escape)': 'closeMenu()',
    '(document:click)': 'outsideClick($event)',
  }
})
export class Header {

  menuOpen = signal(false);

  toggleMenu() {
    this.menuOpen.set(!this.menuOpen());
  }

  closeMenu(){
    this.menuOpen.set(false)
  }

  outsideClick(event: MouseEvent):void{
    const target = event.target as HTMLElement;
  if (!target.closest('.header__top-nav, .header__profile')) this.closeMenu();
  }
}
