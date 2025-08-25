import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { Product } from '../product-list.component';
import { HttpClient } from '@angular/common/http';
import { Store } from '@ngrx/store';
import { takeUntil } from 'rxjs';
import { HasObservablesDirective } from '../../../directives/has-observables.directive';
import { addToCart } from '../../store/cart.actions';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'storefront-product-details',
  imports: [
    RouterLink,
    CurrencyPipe
  ],
  templateUrl: './product-details.component.html',
  styles: ``
})
export class ProductDetailsComponent extends HasObservablesDirective implements OnInit {
  public product: Product | null = null;

  private readonly route = inject(ActivatedRoute);
  private readonly http = inject(HttpClient);
  private readonly store = inject(Store);
  private readonly toastr = inject(ToastrService);

  /**
   * Fetches the product data from the API.
   * Stores the result in the `product` property.
   */
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.http.get<Product>(`https://fakestoreapi.com/products/${id}`)
      .pipe(takeUntil(this.destroy$))
      .subscribe((product) => this.product = product);
  }

  /**
   * Adds the current product to the cart.
   * Dispatches an action to update the cart store.
   * Shows a success message using Toastr.
   */
  public addToCart(): void {
    if (this.product) {
      this.store.dispatch(addToCart({ product: this.product }));

      this.toastr.success(`${this.product.title} added to cart`);
    }
  }
}
