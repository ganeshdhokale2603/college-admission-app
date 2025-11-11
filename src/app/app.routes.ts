import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AdmissionFormComponent } from './admission-form/admission-form.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AdminComponent } from './admin/admin.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'admission-form', component: AdmissionFormComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'admin', component: AdminComponent },
  { path: '**', redirectTo: '' } // wildcard route for 404 redirect to home
];

