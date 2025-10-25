import { Routes } from '@angular/router';
import { MainLayout } from './layout/main-layout/main-layout';

export const routes: Routes = [
    {
        path:'',
        component: MainLayout,
        children:[
            {
                path: '',
                loadChildren: () => import('./landing/landing-module').then(m => m.LandingModule)
            },
            {
                path: 'landing',
                loadChildren: () => import('./landing/landing-module').then(m => m.LandingModule)
            },
            {
                path:'**',
                redirectTo: 'landing'
            }
        ]
    }
    
];
