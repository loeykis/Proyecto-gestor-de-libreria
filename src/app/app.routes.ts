import { Routes } from '@angular/router';
import { LibroListComponent } from './components/libro-list/libro-list';
import { LibroFormComponent } from './components/libro-form/libro-form';

export const routes: Routes = [
  { path: '', component: LibroListComponent },
  { path: 'agregar', component: LibroFormComponent },
  { path: 'editar/:id', component: LibroFormComponent },
];