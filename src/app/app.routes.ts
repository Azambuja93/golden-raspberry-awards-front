import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { MoviesComponent } from './pages/movies/movies.component';
import { ProducersComponent } from './pages/producers/producers.component';
import { StudiosComponent } from './pages/studios/studios.component';
import { WinnersComponent } from './pages/winners/winners.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'movies', component: MoviesComponent },
  { path: 'producers', component: ProducersComponent },
  { path: 'studios', component: StudiosComponent },
  { path: 'winners', component: WinnersComponent },
  {
    path: 'producers',
    loadComponent: () => import('./pages/producers/producers.component').then(m => m.ProducersComponent),
  },
  {
    path: 'studios',
    loadComponent: () => import('./pages/studios/studios.component').then(m => m.StudiosComponent),
  },  
  {
    path: 'winners',
    loadComponent: () =>
      import('./pages/winners/winners.component').then((m) => m.WinnersComponent),
  },
  {
    path: 'multiple-winners',
    loadComponent: () =>
      import('./pages/multiple-winners/multiple-winners.component').then((m) => m.MultipleWinnersComponent),
  }
  
  
  
];
