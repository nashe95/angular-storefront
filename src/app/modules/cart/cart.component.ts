import { Component, inject, OnInit } from '@angular/core';
import { Observable, of } from 'rxjs';
import { CartItem } from '../store/cart.reducer';
import { Store } from '@ngrx/store';
import { Product } from '../product-list/product-list.component';
import { clearCart, reduceQuantity } from '../store/cart.actions';
import { RouterLink } from '@angular/router';
import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'storefront-cart',
  imports: [
    RouterLink,
    AsyncPipe,
    CurrencyPipe
  ],
  templateUrl: './cart.component.html',
  styles: ``
})
export class CartComponent implements OnInit {
  public cartItems$: Observable<{ product: Product; quantity: number }[]> = of([]);

  private readonly store = inject(Store<{items: CartItem[]}>);
  private readonly toastr = inject(ToastrService);

  /**
   * Fetches the cart items from the store.
   */
  ngOnInit(): void {
    this.cartItems$ = this.store.select('items');
  }

  /**
   * Reduces the quantity of the given product in the cart by one.
   * Dispatches an action to update the cart store.
   * Shows a success message using Toastr.
   *
   * @param product - The product for which to reduce the quantity.
   */
  public reduceQuantity(product: Product): void {
    this.store.dispatch(reduceQuantity({ product }));

    this.toastr.success(`${product.title} removed from cart`);
  }

  /**
   * Removes all items from the cart.
   * Dispatches an action to update the cart store.
   * Shows a success message using Toastr.
   */
  public clearCart(): void {
    this.store.dispatch(clearCart());

    this.toastr.success('Cart cleared');
  }
}
