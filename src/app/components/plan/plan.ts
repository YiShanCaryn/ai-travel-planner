import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { TripPlannerService } from '../../services/trip-planner';

@Component({
  imports: [],
  selector: 'app-plan',
  styleUrl: './plan.css',
  templateUrl: './plan.html',
})
export class Plan {
  planner = inject(TripPlannerService);
  private router = inject(Router);

  saveMyTrip() {
    this.planner.saveCurrentTrip();
    this.router.navigate(['my-trips']);
  }
}

