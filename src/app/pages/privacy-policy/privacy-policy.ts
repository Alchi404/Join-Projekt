import { Component, inject } from '@angular/core';
import { Location } from '@angular/common';

/** Privacy policy page with a back button. */
@Component({
  imports: [],
  selector: 'app-privacy-policy',
  styleUrl: './privacy-policy.scss',
  templateUrl: './privacy-policy.html',
})
export class PrivacyPolicy {
  location = inject(Location);


  /**
   * Navigates back to the last visited page.
   */
  goBack() {
    this.location.back();
  }
}
