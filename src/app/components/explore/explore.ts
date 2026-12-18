import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { TripPlannerService } from '../../services/trip-planner';

@Component({
  imports: [FormsModule],
  selector: 'app-explore',
  styleUrl: './explore.css',
  templateUrl: './explore.html',
})
export class Explore implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private planner = inject(TripPlannerService);

  destinations = [
    {
      name: 'Marrakech, Morocco',
      description: 'Discover colorful markets, historic palaces, and peaceful gardens.',
      image: '/images/marrakech.jpg',
      alt: 'Colorful market in Marrakech',
    },
    {
      name: 'Lisbon, Portugal',
      description: 'Colorful streets, ocean views, and local pastries.',
      image: '/images/lisbon.jpg',
      alt: 'Colorful buildings in Lisbon',
    },
    {
      name: 'New York City, USA',
      description: 'Visit famous museums, explore lively neighborhoods, and enjoy the city skyline.',
      image: '/images/new-york.jpg',
      alt: 'New York City skyline',
    },
    {
      name: 'London, England',
      description: 'Historic landmarks, museums, theatre, and lively neighborhoods.',
      image: '/images/london.jpg',
      alt: 'A landmark in London',
    },
    {
      name: 'Dubai, UAE',
      description: 'Modern architecture, desert landscapes, and dining.',
      image: '/images/dubai.jpg',
      alt: 'Dubai skyline',
    },
    {
      name: 'Hanoi, Vietnam',
      description: 'Explore the Old Quarter, local food, lakes, and historic sites.',
      image: '/images/hanoi.jpg',
      alt: 'A street in Hanoi',
    },
    {
      name: 'Singapore',
      description: 'Explore gardens, waterfront views, lively heritage districts, and local food.',
      image: '/images/singapore.jpg',
      alt: 'Gardens and modern skyline in Singapore',
    },
    {
      name: 'Rome, Italy',
      description: 'Ancient landmarks, lively piazzas, and delicious Italian food.',
      image: '/images/rome.jpg',
      alt: 'An ancient landmark in Rome',
    },
  ];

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

  ngOnInit() {
    const destination =
      this.route.snapshot.queryParamMap.get('destination');

    if (destination) {
      this.trip.destination = destination;
    }
  }

}
