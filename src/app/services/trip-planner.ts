import { Injectable, signal } from '@angular/core';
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
    constructor(private http: HttpClient) {}

    currentRequest = signal<TripRequest | null>(null);
    currentPlan = signal<string | null>(null);
    savedTrip = signal<TripSaved[]>([]);

    async createPlan(request: TripRequest) {
        this.currentRequest.set(request);

        const result = await firstValueFrom(
            this.http.post<{ plan: string }>('/api/plan', request)
        );
        this.currentPlan.set(result.plan);
    }

    saveCurrentTrip() {
        const request = this.currentRequest();
        const plan = this.currentPlan();

        if (!request || !plan) return;

        this.savedTrip.update((trips) => [...trips, { request, plan }]);
    }
}
