import { Component, inject } from '@angular/core';
import { TripPlannerService } from '../../services/trip-planner';

@Component({
  imports: [],
  selector: 'app-my-trips',
  styleUrl: './my-trips.css',
  templateUrl: './my-trips.html',
})
export class MyTrips {
  planner = inject(TripPlannerService);
}
