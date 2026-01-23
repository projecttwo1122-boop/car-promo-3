import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home.page').then(m => m.HomePage)
  },
  {
    path: 'thank-you',
    loadComponent: () => import('./pages/thank-you.page').then(m => m.ThankYouPage)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
