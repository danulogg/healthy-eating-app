import { Routes } from '@angular/router';

import { TipList } from './features/tips/tip-list/tip-list';
import { TipDetailsComponent } from './features/tips/tip-details/tip-details';
import { NotFoundComponent } from './core/pages/not-found/not-found';

export const routes: Routes = [

  { path: '', redirectTo: 'tips', pathMatch: 'full' },
  { path: 'tips', component: TipList },

  { path: 'tip/:id', component: TipDetailsComponent },

  { path: '**', component: NotFoundComponent }
];