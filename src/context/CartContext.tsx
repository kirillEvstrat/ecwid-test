import { createContext, useReducer, useEffect, type ReactNode, type Dispatch } from 'react';
import type { Product } from '../Types';

export interface CartItem extends Pick<Product, 'id' | 'name' | 'price' | 'defaultDisplayedPriceFormatted' | 'thumbnailUrl'> {
  quantity: number;
}

interface CartState {
  items: CartItem[];
}

type CartAction =
  | { type: 'ADD_TO_CART'; payload: Pick<Product, 'id' | 'name' | 'price' | 'defaultDisplayedPriceFormatted' | 'thumbnailUrl'> }
  | { type: 'REMOVE_FROM_CART'; payload: number }
  | { type: 'CLEAR_CART' }
  | { type: 'LOAD_CART'; payload: CartItem[] };

interface CartContextType {
  state: CartState;
  dispatch: Dispatch<CartAction>;
  cartCount: number;
}

const CART_STORAGE_KEY = 'ecwid-cart';

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existingItemIndex = state.items.findIndex(
        item => item.id === action.payload.id
      );

      let newItems: CartItem[];
      if (existingItemIndex >= 0) {
        newItems = [...state.items];
        newItems[existingItemIndex] = {
          ...newItems[existingItemIndex],
          quantity: newItems[existingItemIndex].quantity + 1,
        };
      } else {
        // Only store minimal necessary data in Context and localStorage
        const minimalItem: CartItem = {
          id: action.payload.id,
          name: action.payload.name,
          price: action.payload.price,
          defaultDisplayedPriceFormatted: action.payload.defaultDisplayedPriceFormatted,
          thumbnailUrl: action.payload.thumbnailUrl,
          quantity: 1,
        };
        newItems = [...state.items, minimalItem];
      }

      return { items: newItems };
    }

    case 'REMOVE_FROM_CART': {
      return {
        items: state.items.filter(item => item.id !== action.payload),
      };
    }

    case 'CLEAR_CART': {
      return { items: [] };
    }

    case 'LOAD_CART': {
      return { items: action.payload };
    }

    default:
      return state;
  }
};

const defaultValue: CartContextType = {
  state: { items: [] },
  dispatch: () => null,
  cartCount: 0,
};

export const CartContext = createContext<CartContextType>(defaultValue);

const loadInitialCart = (): CartState => {
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    if (stored) {
      const items = JSON.parse(stored);
      return { items };
    }
  } catch (error) {
    console.error('Error loading cart from localStorage:', error);
  }
  return { items: [] };
};

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(cartReducer, null, loadInitialCart);

  // Sync cart to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.items));
    } catch (error) {
      console.error('Error saving cart to localStorage:', error);
    }
  }, [state.items]);

  const cartCount = state.items.reduce((total, item) => total + item.quantity, 0);

  return (
    <CartContext.Provider value={{ state, dispatch, cartCount }}>
      {children}
    </CartContext.Provider>
  );
};
