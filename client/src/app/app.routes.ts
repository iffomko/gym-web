import { Routes } from '@angular/router';
import { CoachesComponent } from './components/coachers/coaches.component';
import { ReservationsComponent } from './components/reservations/reservations.component';
import {HomeComponent} from './components/home/home.component';
import {LoginComponent} from './components/login/login.component';
import {RegisterComponent} from './components/register/register.component';

export const routes: Routes = [
  {path: '', component: HomeComponent},
  {path: 'login', component: LoginComponent, pathMatch: 'full'},
  {path: 'register', component: RegisterComponent, pathMatch: 'full'},
  {path: 'coaches', component: CoachesComponent, pathMatch: 'full'},
  {path: 'reservations', component: ReservationsComponent, pathMatch: 'full'},
];
