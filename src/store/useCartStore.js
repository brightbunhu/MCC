import { create } from 'zustand';

export const useCartStore = create((set, get) => ({
  cartItems: [],
  isOpen: false,

  toggleCart: (open) => set((state) => ({ 
    isOpen: open !== undefined ? open : !state.isOpen 
  })),

  addToCart: (product, size) => set((state) => {
    const existingIndex = state.cartItems.findIndex(
      (item) => item.product.id === product.id && item.size === size
    );

    if (existingIndex > -1) {
      const updatedItems = [...state.cartItems];
      updatedItems[existingIndex].quantity += 1;
      return { cartItems: updatedItems, isOpen: true };
    } else {
      return { 
        cartItems: [...state.cartItems, { product, size, quantity: 1 }], 
        isOpen: true 
      };
    }
  }),

  removeFromCart: (productId, size) => set((state) => ({
    cartItems: state.cartItems.filter(
      (item) => !(item.product.id === productId && item.size === size)
    )
  })),

  updateQuantity: (productId, size, amount) => set((state) => {
    const updatedItems = state.cartItems.map((item) => {
      if (item.product.id === productId && item.size === size) {
        const newQty = item.quantity + amount;
        return { ...item, quantity: Math.max(1, newQty) };
      }
      return item;
    });
    return { cartItems: updatedItems };
  }),

  clearCart: () => set({ cartItems: [] }),

  getCartCount: () => {
    return get().cartItems.reduce((acc, item) => acc + item.quantity, 0);
  },

  getCartTotal: () => {
    return get().cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  }
}));
