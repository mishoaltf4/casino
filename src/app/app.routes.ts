import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home'),
    title: 'betlive | ყველაფერი თამაშია',
  },
  // Feature routes (sports, casino, slots…) are added as each feature is built.
  { path: '**', redirectTo: '' },
];
