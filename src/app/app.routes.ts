
// src/app/app.routes.ts

import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/auth/login/login.component';
import { RegisterComponent } from './pages/auth/register/register.component';
import { personnelGuard, medecinGuard, patientGuard } from './services/auth.guard';
import { DashboardComponent } from './dashboard/dashboard.component';
export const routes: Routes = [

  // ACCUEIL
  {
    path: '',
    component: HomeComponent
  },

  // AUTH
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'register',
    component: RegisterComponent
  },

  // ------------------------
  // PERSONNEL (lazy loading)
  // ------------------------
  {
    path: 'dashboard-personnel',
    loadComponent: () =>
      import('./pages/personnel/dashboard-personnel.component')
        .then(m => m.DashboardPersonnelComponent),
    canActivate: [personnelGuard],
    children: [
      // Route par défaut - redirige vers 'patients'
      {
        path: '',
        redirectTo: 'patients',
        pathMatch: 'full'
      },
      {
        path: 'medecins',
        loadComponent: () =>
          import('./pages/personnel/gestion-medecins.component')
            .then(m => m.GestionMedecinsComponent)
      },
      {
        path: 'patients',
        loadComponent: () =>
          import('./pages/personnel/gestion-patients.component')
            .then(m => m.GestionPatientsComponent)
      },
      {
        path: 'rendezvous',
        loadComponent: () =>
          import('./pages/personnel/gestion-rendezvous.component')
            .then(m => m.GestionRendezvousComponent)
      },
      {
        path: 'consultations',
        loadComponent: () =>
          import('./pages/personnel/consultation-list.component')
            .then(m => m.ConsultationListComponent)
      }
    ]
  },

  // ---------------------
  // MEDECIN (lazy loading)
  // ---------------------
  {
    path: 'medecin',
    loadComponent: () =>
      import('./pages/medecin/medecin-dashboard.component')
        .then(m => m.MedecinDashboardComponent),
    canActivate: [medecinGuard],
    children: [
      {
        path: 'consultations',
        loadComponent: () =>
          import('./pages/medecin/medecin-consultations.component')
            .then(m => m.MedecinConsultationsComponent)
      },
      {
        path: 'rendezvous',
        loadComponent: () =>
          import('./pages/medecin/medecin-rendezvous.component')
            .then(m => m.MedecinRendezVousComponent)
      }
    ]
  },

  // ---------------------
  // PATIENT (lazy loading)
  // ---------------------
  {
    path: 'patient',
    loadComponent: () =>
      import('./patients/patient.component')
        .then(m => m.PatientComponent),
    canActivate: [patientGuard]
  },

   // DASHBOARD (Route principale)
  {
    path: 'dashboard',
    component: DashboardComponent
    // Ajoutez un guard si nécessaire : canActivate: [personnelGuard]
  },

  // 404 → HOME
  {
    path: '**',
    redirectTo: ''
  }
];