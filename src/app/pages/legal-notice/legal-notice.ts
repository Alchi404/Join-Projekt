import { Component, inject } from '@angular/core';
import { Location } from '@angular/common';

/** Legal notice page with a back button. */
@Component({
  imports: [],
  selector: 'app-legal-notice',
  styleUrl: './legal-notice.scss',
  templateUrl: './legal-notice.html',
})
export class LegalNotice {
  location = inject(Location);


  /**
   * Navigates back to the last visited page.
   */
  goBack() {
    this.location.back();
  }
}
