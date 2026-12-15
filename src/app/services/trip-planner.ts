import { isPlatformBrowser } from '@angular/common';
import { Injectable, signal, PLATFORM_ID, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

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
    private platformId = inject(PLATFORM_ID);

    currentRequest = signal<TripRequest | null>(null);
    currentPlan = signal<string | null>(null);
    savedTrip = signal<TripSaved[]>([]);

    constructor(private http: HttpClient){
        if (isPlatformBrowser(this.platformId)) {
            const saved = localStorage.getItem('savedTrip');

            if (saved) {
                try {
                    const trips: unknown = JSON.parse(saved);
                    if (Array.isArray(trips)) {
                        this.savedTrip.set(trips as TripSaved[]);
                    }
                } catch {
                    localStorage.removeItem('savedTrip');
                }
            }
        }
    }

    async createPlan(request: TripRequest) {
        this.currentRequest.set(request);
        this.currentPlan.set(null);

        const result = await firstValueFrom(
            this.http.post<{ plan: string }>('/api/plan', request)
        );
        this.currentPlan.set(result.plan);
    }

    saveCurrentTrip() {
        const request = this.currentRequest();
        const plan = this.currentPlan();

        if (!request || !plan) return;

        const trips = [...this.savedTrip(), { request, plan }];
        this.savedTrip.set(trips);

        if (isPlatformBrowser(this.platformId)) {
            localStorage.setItem('savedTrip', JSON.stringify(trips));
        }
    }

    removeTrip(index: number) {
        const updatedTrips = this.savedTrip().filter(
            (_, tripIndex) => tripIndex !== index
        );

        this.savedTrip.set(updatedTrips);

        if (isPlatformBrowser(this.platformId)) {
            localStorage.setItem('savedTrip', JSON.stringify(updatedTrips));
        }
    }
}
