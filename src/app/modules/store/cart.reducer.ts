import { createReducer, on } from '@ngrx/store';
import { Product } from '../product-list/product-list.component';
import { addToCart, clearCart, reduceQuantity } from './cart.actions';

export interface CartItem {
  product: Product;
  quantity: number;
}

/**
 * The initial state of the cart reducer.
 */
const items: CartItem[] = JSON.parse(localStorage.getItem('cart') ?? '[]') || [];

/**
 * The reducer for the cart.
 *
 * This reducer manages the state of the cart, adding and removing items as well as clearing the cart.
 */
export const cartReducer = createReducer(
  items,
  on(addToCart, (state, action) => {
    const existingItem = state.find((item: CartItem) => item?.product.id === action.product.id);
    if (existingItem) {
      const updatedState = state.map((item) =>
        item.product.id === action.product.id ? { ...item, quantity: item.quantity + 1 } : item
      );
      localStorage.setItem('cart', JSON.stringify(updatedState));
      return updatedState;
    }

    const newState = [...state, { product: action.product, quantity: 1 }];
    localStorage.setItem('cart', JSON.stringify(newState));

    return newState;
  }),
  on(reduceQuantity, (state, action) => {
    const existingItem = state.find((item: CartItem) => item?.product.id === action.product.id);
    if (existingItem) {
      if (existingItem.quantity > 1) {
        const updatedState = state.map((item) =>
          item.product.id === action.product.id ? { ...item, quantity: item.quantity - 1 } : item
        );
        localStorage.setItem('cart', JSON.stringify(updatedState));

        return updatedState;
      } else {
        const updatedState = state.filter((item) => item.product.id !== action.product.id);
        localStorage.setItem('cart', JSON.stringify(updatedState));

        return updatedState;
      }
    }

    return state;
  }),
  on(clearCart, (state) => {
    localStorage.removeItem('cart');

    return [];
  })
);
