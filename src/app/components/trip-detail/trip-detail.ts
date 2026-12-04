import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TripPlannerService } from '../../services/trip-planner';

@Component({
  imports: [RouterLink],
  selector: 'app-trip-detail',
  styleUrl: './trip-detail.css',
  templateUrl: './trip-detail.html',
})
export class TripDetail {
  private route = inject(ActivatedRoute);
  private planner = inject(TripPlannerService);

  get trip() {
    const tripNumber = Number(this.route.snapshot.paramMap.get('id'));
    return Number.isInteger(tripNumber) && tripNumber > 0
    ? this.planner.savedTrip()[tripNumber - 1] ?? null
    : null;
  }
}
