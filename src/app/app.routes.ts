import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/dashboard').then((m) => m.Dashboard),
    title: 'دخل‌وخرج',
  },
  {
    path: 'expenses',
    loadComponent: () => import('./expense-list/expense-list').then((m) => m.ExpenseList),
    title: 'همه‌ی خرج‌ها · دخل‌وخرج',
  },
  { path: '**', redirectTo: '' },
];