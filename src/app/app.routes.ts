import { Routes } from '@angular/router';
import { ProductListComponent } from './modules/product-list/product-list.component';
import { ProductDetailsComponent } from './modules/product-list/product-details/product-details.component';
import { CartComponent } from './modules/cart/cart.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'product-list',
    pathMatch: 'full'
  },
  {
    path: 'product-list',
    loadComponent: () => import('./modules/product-list/product-list.component').then(() => ProductListComponent),
  },
  {
    path: 'product/:id',
    loadComponent: () => import('./modules/product-list/product-details/product-details.component').then(() => ProductDetailsComponent)
  },
  {
    path: 'cart',
    loadComponent: () => import('./modules/cart/cart.component').then(() => CartComponent)
  },
];
