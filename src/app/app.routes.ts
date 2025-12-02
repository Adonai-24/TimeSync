import { Routes } from '@angular/router';
import { Login } from './auth/login/login';
// import { AuthGuard } from './core/auth/auth.guard';
// import { NoAuthGuard } from './core/auth/no-auth.guard';


export const routes: Routes = [
    {
        path: '',
        redirectTo: '/auth/login',
        pathMatch: 'full' 
    },
    {
        path: 'auth/login',
        component: Login,
        // canActivate: [NoAuthGuard]
    },
    // {
    //     path: 'food',
    //     loadChildren: () => import('./pages/food/food.routes').then(m => m.FOOD_ROUTES),
    //     // canActivate: [AuthGuard]
    // },
    { 
        path: '**',
        redirectTo: '/auth/login'
    }
];