import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Explore } from './components/explore/explore'
import { MyTrips } from './components/my-trips/my-trips'
import { Plan } from './components/plan/plan'

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'explore', component: Explore },
    { path: 'my-trips', component: MyTrips },
    { path: 'plan', component: Plan },
];
