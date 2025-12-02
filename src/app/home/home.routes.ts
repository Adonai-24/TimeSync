import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { Data } from './data/data';


export const HOME_ROUTES: Routes = [
    { path: 'dashboard', component: Dashboard },
    { path: 'data', component: Data },
];