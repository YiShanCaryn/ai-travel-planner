import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TripPlannerService } from '../../services/trip-planner';

@Component({
  imports: [FormsModule],
  selector: 'app-explore',
  styleUrl: './explore.css',
  templateUrl: './explore.html',
})
export class Explore {
  private router = inject(Router);
  private planner = inject(TripPlannerService);

  trip = {
    destination: '',
    days: 5,
    budget: 'moderate',
    interests: '',
  };

  async submitTrip() {
    await this.planner.createPlan(this.trip);
    this.router.navigate(['/plan']);
  }

}
