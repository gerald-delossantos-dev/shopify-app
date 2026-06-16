import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter, Routes } from '@angular/router';
import { AppComponent } from './app/app.component';
import { DashboardComponent } from './app/pages/dashboard.component';
import { CrudPageComponent } from './app/pages/crud-page.component';
import { PaymentComponent } from './app/pages/payment.component';
import { PaymentResultComponent } from './app/pages/payment-result.component';

const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'products', component: CrudPageComponent, data: { type: 'products' } },
  { path: 'orders', component: CrudPageComponent, data: { type: 'orders' } },
  { path: 'customers', component: CrudPageComponent, data: { type: 'customers' } },
  { path: 'discounts', component: CrudPageComponent, data: { type: 'discounts' } },
  { path: 'automations', component: CrudPageComponent, data: { type: 'automations' } },
  { path: 'analytics', component: DashboardComponent },
  { path: 'settings', component: CrudPageComponent, data: { type: 'settings' } },
  { path: 'subscribe', component: PaymentComponent },
  { path: 'payment-success', component: PaymentResultComponent, data: { status: 'success' } },
  { path: 'payment-cancel', component: PaymentResultComponent, data: { status: 'cancel' } }
];
bootstrapApplication(AppComponent, { providers: [provideHttpClient(), provideRouter(routes)] }).catch(console.error);
