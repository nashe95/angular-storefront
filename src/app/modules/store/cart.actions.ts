import { createAction, props } from '@ngrx/store';
import { Product } from '../product-list/product-list.component';

/**
 * Adds contents to the cart
 */
export const addToCart = createAction(
  '[Cart] Add To Cart',
  props<{ product: Product }>()
);

/**
 * Reduce quantity of contents in cart
 */
export const reduceQuantity = createAction(
  '[Cart] Reduce Quantity',
  props<{ product: Product }>()
);

/**
 * Clear the contents of the cart
 */
export const clearCart = createAction(
  '[Cart] Clear Cart'
);
