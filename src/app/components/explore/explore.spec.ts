import { HttpErrorResponse } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { Explore } from './explore';
import { TripPlannerService } from '../../services/trip-planner';

describe('Explore', () => {
  let component: Explore;
  let fixture: ComponentFixture<Explore>;
  let planner: { createPlan: () => Promise<void>; saveCurrentTrip: () => void };
  let navigationCalled: boolean;

  beforeEach(async () => {
    planner = {
      createPlan: async () => {},
      saveCurrentTrip: () => {},
    };
    navigationCalled = false;

    await TestBed.configureTestingModule({
      imports: [Explore],
      providers: [
        { provide: TripPlannerService, useValue: planner },
        {
          provide: Router,
          useValue: {
            navigate: async () => {
              navigationCalled = true;
              return true;
            },
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Explore);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows API errors and stops loading when plan creation fails', async () => {
    planner.createPlan = async () => {
      throw new HttpErrorResponse({
        status: 503,
        error: { error: 'Service temporarily unavailable.' },
      });
    };

    await component.submitTrip();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(component.isLoading()).toBe(false);
    expect(component.errorMessage()).toBe('Service temporarily unavailable.');
    expect(fixture.nativeElement.textContent).toContain('Service temporarily unavailable.');
    expect(navigationCalled).toBe(false);
  });
});
