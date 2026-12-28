import { Component, inject } from '@angular/core';
import { Location } from '@angular/common';

/** Help page with a back button. */
@Component({
  imports: [],
  selector: 'app-help',
  styleUrl: './help.scss',
  templateUrl: './help.html',
})
export class Help {
  location = inject(Location);


  /**
   * Navigates back to the last visited page.
   */
  goBack() {
    this.location.back();
  }
}
