import { Component } from '@angular/core';

@Component({
  selector: 'app-housing-location',
  imports: [],
  template: `
    <section class="listing">
      <img class="listing-photo" [src]="housingLocation?.photo" alt="Photo of the example house"/>
      <h2 class="listing-heading">{{ housingLocation?.name }}</h2>
      <p class="listing-location">{{ housingLocation?.city }}, {{ housingLocation?.state }}</p>
    </section>
  `,
  styleUrls: ['./housing-location.scss']
})
export class HousingLocation {
  housingLocation: any;
}