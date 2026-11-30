import { Routes } from '@angular/router';
import { Layout } from './components/layout/layout';
import { PaymentSuccessComponent } from './components/payment-success/payment-success';
import { PaymentCancelComponent } from './components/payment-cancel/payment-cancel';
import { RegisterComponent } from './components/register/register';
import { PlanSelectionComponent } from './components/plan-selection/plan-selection';
import { LegalPageComponent } from './components/legal-page/legal-page.component';

export const routes: Routes = [
  { path: '', component: Layout },
  { path: 'terms', component: LegalPageComponent, data: { page: 'terms' } },
  { path: 'privacy', component: LegalPageComponent, data: { page: 'privacy' } },
  { path: 'terminos', redirectTo: 'terms', pathMatch: 'full' },
  { path: 'privacidad', redirectTo: 'privacy', pathMatch: 'full' },
  { path: 'register', component: RegisterComponent },
  { path: 'plans', component: PlanSelectionComponent },
  { path: 'payment/success', component: PaymentSuccessComponent },
  { path: 'payment/cancel', component: PaymentCancelComponent },
];
