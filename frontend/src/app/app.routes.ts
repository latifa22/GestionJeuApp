import { Routes } from '@angular/router';

import { About } from './pages/about/about.component';

import { JeuList } from './pages/jeux/jeu-list/jeu-list.component';
import { JeuDetail } from './pages/jeux/jeu-detail/jeu-detail.component';
import { JeuForm } from './pages/jeux/jeu-form/jeu-form.component';

import { PartieList } from './pages/parties/partie-list/partie-list.component';
import { PartieDetail } from './pages/parties/partie-detail/partie-detail.component';
import { PartieForm } from './pages/parties/partie-form/partie-form.component';

import { LoginComponent } from './pages/login/login.component';
import { SignupComponent } from './pages/signup/signup.component';

import { authGuard } from './guards/auth.guard';
import { adminGuard } from './guards/admin.guard';

import { LoanList } from './pages/loans/loan-list/loan-list.component';
import { LoanForm } from './pages/loans/loan-form/loan-form.component';
import { LoanByLocation } from './pages/loans/loan-by-location/loan-by-location.component';

export const routes: Routes = [
  { path: 'about', component: About },

  { path: 'jeux', component: JeuList },
  { path: 'jeux/new', component: JeuForm, canActivate: [adminGuard] },
  { path: 'jeux/:id', component: JeuDetail },
  { path: 'jeux/:id/edit', component: JeuForm, canActivate: [adminGuard] },

  { path: 'parties', component: PartieList, canActivate: [authGuard] },
  { path: 'parties/new', component: PartieForm, canActivate: [authGuard] },
  { path: 'parties/:id', component: PartieDetail, canActivate: [authGuard] },
  { path: 'parties/:id/edit', component: PartieForm, canActivate: [authGuard] },

  { path: 'loans', component: LoanList, canActivate: [authGuard] },
  { path: 'loans/new', component: LoanForm, canActivate: [authGuard] },
  { path: 'loans/by-location', component: LoanByLocation, canActivate: [authGuard]},

  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },

  { path: '', redirectTo: 'about', pathMatch: 'full' },
  { path: '**', redirectTo: 'about' }
];