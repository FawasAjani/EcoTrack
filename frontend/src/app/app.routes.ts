import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Signup } from './signup/signup';
import { ResetPassword } from './reset-password/reset-password';
import { Home } from './home/home';
import { ActivityTracker } from './activity-tracker/activity-tracker';
import { WeeklySummary } from './weekly-summary/weekly-summary';
import { FoodTracker } from './food-tracker/food-tracker';
import { ElectricityTracker } from './electricity-tracker/electricity-tracker';
import { Settings } from './settings/settings';
import { EcoAssistant } from './eco-assistant/eco-assistant';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  // Public routes
  { path: 'login', component: Login },
  { path: 'signup', component: Signup },
  { path: 'reset-password', component: ResetPassword },

  // Protected routes
  { path: 'home', component: Home, canActivate: [authGuard] },
  { path: 'activity-tracker', component: ActivityTracker, canActivate: [authGuard] },
  { path: 'weekly-summary', component: WeeklySummary, canActivate: [authGuard] },
  { path: 'food-tracker', component: FoodTracker, canActivate: [authGuard] },
  { path: 'electricity-tracker', component: ElectricityTracker, canActivate: [authGuard] },
  { path: 'settings', component: Settings, canActivate: [authGuard] },
  { path: 'eco-assistant', component: EcoAssistant, canActivate: [authGuard] },

  // Default route
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];