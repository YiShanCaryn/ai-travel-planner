import { TestBed } from '@angular/core/testing';
import { TripPlannerService } from './trip-planner';

describe('TripPlanner', () => {
  let service: TripPlannerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TripPlannerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
