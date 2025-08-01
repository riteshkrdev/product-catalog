import { Routes } from '@angular/router';
import path from 'path';

export const routes: Routes = [
  {path:'',loadComponent: () => import('../app/pages/product-list/product-list').then( m => m.ProductList)}
];
