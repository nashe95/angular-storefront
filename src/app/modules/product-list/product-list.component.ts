import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Store } from '@ngrx/store';
import { takeUntil } from 'rxjs';
import { HasObservablesDirective } from '../../directives/has-observables.directive';
import { addToCart } from '../store/cart.actions';
import { ToastrService } from 'ngx-toastr';

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

@Component({
  selector: 'storefront-product-list',
  imports: [
    RouterLink,
    CurrencyPipe
  ],
  templateUrl: './product-list.component.html',
  styles: ``
})
export class ProductListComponent extends HasObservablesDirective implements OnInit {
  public products: Product[] = [];

  private readonly http = inject(HttpClient);
  private readonly store = inject(Store);
  private readonly toastr = inject(ToastrService);

  /**
   * Fetches the product data from the API.
   * Stores the result in the `products` property.
   */
  ngOnInit(): void {
    this.http.get<Product[]>('https://fakestoreapi.com/products')
      .pipe(takeUntil(this.destroy$))
      .subscribe((res) => this.products = res);
  }

  /**
   * Adds a product to the cart and shows a success message.
   *
   * @param product - The product to be added to the cart.
   */
  public addToCart(product: Product): void {
    this.store.dispatch(addToCart({ product }));

    this.toastr.success(`${product.title} added to cart`);
  }
}
