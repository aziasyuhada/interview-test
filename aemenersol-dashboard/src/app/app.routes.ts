import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './core/auth.guard';
import { DashboardComponent } from './interviewTest/dashboard/dashboard';
import { SignInComponent } from './interviewTest/sign-in/sign-in';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'sign-in' },
  { path: 'sign-in', component: SignInComponent, canActivate: [guestGuard] },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: 'sign-in' },
];
