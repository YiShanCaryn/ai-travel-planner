import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Explore } from './components/explore/explore'
import { MyTrips } from './components/my-trips/my-trips'

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'explore', component: Explore },
    { path: 'my-trips', component: MyTrips },
];
