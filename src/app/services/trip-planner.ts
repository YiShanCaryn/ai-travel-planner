import { Injectable, signal } from '@angular/core';

export type TripRequest = {
    destination: string;
    days: number;
    budget: string;
    interests: string;
};

export type TripSaved = {
    request: TripRequest;
    plan: string;
};

@Injectable({providedIn: 'root'})
export class TripPlannerService {
    currentRequest = signal<TripRequest | null>(null);
    currentPlan = signal<string | null>(null);
    savedTrip = signal<TripSaved[]>([]);

    createDemoPlan(request: TripRequest) {
        this.currentRequest.set(request);
        this.currentPlan.set(
            `Demo itinerary for ${request.destination}: ${request.days} days, ` +
            `${request.budget} budget. Interests: ${request.interests || 'general sightseeing'}.`
        );
    }

    saveCurrentTrip() {
        const request = this.currentRequest();
        const plan = this.currentPlan();

        if (!request || !plan) return;

        this.savedTrip.update((trips) => [...trips, { request, plan }]);
    }
}
