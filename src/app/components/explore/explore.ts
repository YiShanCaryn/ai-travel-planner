import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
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

  isLoading = signal(false);
  errorMessage = signal('');

  async submitTrip() {
    this.isLoading.set(true);
    this.errorMessage.set('');

    try {
      await this.planner.createPlan(this.trip);
      this.router.navigate(['/plan']);
    } catch (error: unknown) {
      if (error instanceof HttpErrorResponse) {
        const apiMessage = error.error?.error;
        this.errorMessage.set(typeof apiMessage === 'string'
          ? apiMessage
          : error.status === 0
            ? 'Unable to reach the trip-planning service. Please try again.'
            : 'Could not create your plan. Please try again.');
      } else {
        this.errorMessage.set('Could not create your plan. Please try again.');
      }
    } finally {
      this.isLoading.set(false);
    }
  }

  chooseDestination(destination: string) {
    this.trip.destination = destination;

    document.getElementById('trip-form')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }

}
