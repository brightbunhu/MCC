import React, { useState } from 'react';
import { FiX, FiPlus, FiMinus, FiTrash2, FiShoppingBag, FiCheckCircle } from 'react-icons/fi';
import { useCartStore } from '../store/useCartStore';

const CartDrawer = () => {
  const isOpen = useCartStore((state) => state.isOpen);
  const toggleCart = useCartStore((state) => state.toggleCart);
  const cartItems = useCartStore((state) => state.cartItems);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const clearCart = useCartStore((state) => state.clearCart);
  const getCartTotal = useCartStore((state) => state.getCartTotal);
  
  const [checkoutComplete, setCheckoutComplete] = useState(false);
  const [loading, setLoading] = useState(false);

  const total = getCartTotal();

  const handleCheckout = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setCheckoutComplete(true);
      clearCart();
    }, 2000);
  };

  const handleClose = () => {
    setCheckoutComplete(false);
    toggleCart(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true">
      <div className="absolute inset-0 overflow-hidden">
        {/* Dark overlay backdrop */}
        <div 
          onClick={handleClose}
          className="absolute inset-0 bg-navy-950/80 backdrop-blur-sm transition-opacity"
        />

        <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
          <div className="pointer-events-auto w-screen max-w-md">
            <div className="flex h-full flex-col bg-navy-900 border-l border-white/10 shadow-2xl">
              
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-white/5 bg-navy-950">
                <h2 className="text-lg font-bold text-white flex items-center space-x-2">
                  <FiShoppingBag className="text-primary" />
                  <span>Support Shop Cart</span>
                </h2>
                <button
                  type="button"
                  onClick={handleClose}
                  className="rounded-md text-slate-400 hover:text-white focus:outline-none"
                >
                  <FiX className="text-2xl" />
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                {checkoutComplete ? (
                  <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                    <FiCheckCircle className="text-secondary text-6xl animate-bounce" />
                    <h3 className="text-xl font-bold text-white">Order Received!</h3>
                    <p className="text-sm text-slate-400 max-w-xs">
                      Thank you for supporting Midlands Catholic Chorale. Your transaction was processed successfully. A confirmation message has been prepared for dispatch.
                    </p>
                    <button
                      onClick={handleClose}
                      className="px-6 py-2 bg-primary text-navy-900 rounded-full font-bold text-sm hover:bg-secondary transition-colors"
                    >
                      Continue Exploring
                    </button>
                  </div>
                ) : cartItems.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                    <FiShoppingBag className="text-slate-600 text-6xl" />
                    <p className="text-slate-400 font-medium">Your cart is empty.</p>
                    <p className="text-xs text-slate-500 max-w-xs">
                      Support our recording group and mission by purchasing T-shirts, Hoodies, or Mugs.
                    </p>
                    <button
                      onClick={() => toggleCart(false)}
                      className="px-6 py-2 bg-navy-800 border border-slate-700 text-slate-200 rounded-full text-sm font-semibold hover:border-primary hover:text-primary transition-all duration-300"
                    >
                      Browse Store
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cartItems.map((item, idx) => (
                      <div 
                        key={`${item.product.id}-${item.size}`}
                        className="flex items-center space-x-4 p-3 rounded-xl bg-white/5 border border-white/5"
                      >
                        <img 
                          src={item.product.image} 
                          alt={item.product.name} 
                          className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-bold text-white truncate">{item.product.name}</h4>
                          <p className="text-xs text-slate-400">Size: <span className="text-primary font-semibold">{item.size}</span></p>
                          <div className="flex items-center space-x-2 mt-2">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.size, -1)}
                              className="p-1 rounded bg-navy-800 text-slate-400 hover:text-white"
                            >
                              <FiMinus className="text-xs" />
                            </button>
                            <span className="text-sm text-white font-medium w-6 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.size, 1)}
                              className="p-1 rounded bg-navy-800 text-slate-400 hover:text-white"
                            >
                              <FiPlus className="text-xs" />
                            </button>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-sm font-bold text-white">
                            ${(item.product.price * item.quantity).toFixed(2)}
                          </span>
                          <button
                            onClick={() => removeFromCart(item.product.id, item.size)}
                            className="block text-slate-500 hover:text-red-400 mt-2 ml-auto"
                            aria-label="Remove item"
                          >
                            <FiTrash2 className="text-sm" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer Checkout Block */}
              {!checkoutComplete && cartItems.length > 0 && (
                <div className="border-t border-white/5 bg-navy-950 px-6 py-6 space-y-4">
                  <div className="flex justify-between items-center text-slate-300">
                    <span className="text-sm">Subtotal</span>
                    <span className="text-lg font-bold text-white">${total.toFixed(2)} USD</span>
                  </div>
                  <div className="flex justify-between items-center text-xs text-slate-500">
                    <span>Payment Methods Accepted</span>
                    <span>EcoCash, ZIPIT, Cards</span>
                  </div>
                  <button
                    onClick={handleCheckout}
                    disabled={loading}
                    className="w-full py-3 bg-gradient-to-r from-primary to-secondary text-navy-900 rounded-xl font-extrabold text-sm uppercase tracking-wider glow-primary hover:from-white hover:to-white transition-all duration-300 disabled:opacity-50"
                  >
                    {loading ? 'Processing Order...' : `Proceed to Pay $${total.toFixed(2)}`}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;
