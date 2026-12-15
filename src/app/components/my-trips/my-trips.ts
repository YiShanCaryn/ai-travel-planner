import { Component, inject } from '@angular/core';
import { TripPlannerService } from '../../services/trip-planner';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-my-trips',
  styleUrl: './my-trips.css',
  templateUrl: './my-trips.html',
})
export class MyTrips {
  planner = inject(TripPlannerService);
  
  confirmRemove(index: number, destination: string) {
    const confirmed = window.confirm(
      `Remove your trip to ${destination}?`
    );

    if (confirmed) {
      this.planner.removeTrip(index);
    }
  }
}
