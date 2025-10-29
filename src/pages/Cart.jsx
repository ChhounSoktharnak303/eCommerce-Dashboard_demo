import React from 'react';
import { useApp } from '../context/AppContext.jsx';

const Cart = () => {
  const { cart, removeFromCart, updateCartQuantity, products, isLoading } = useApp();

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const getAvailableStock = (productId) => {
    const product = products.find(p => p.id === productId);
    if (!product) return 0;
    return product.stock;
  };

  const handleIncreaseQuantity = (productId) => {
    const availableStock = getAvailableStock(productId);
    if (availableStock <= 0) {
      alert('No more items available in stock.');
      return;
    }
    // Increase by exactly 1
    updateCartQuantity(productId, 1);
  };

  const handleDecreaseQuantity = (productId, currentQuantity) => {
    if (currentQuantity === 1) {
      removeFromCart(productId);
    } else {
      // Decrease by exactly 1
      updateCartQuantity(productId, -1);
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
        <p className="text-gray-500 text-lg">Loading...</p>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
        <p className="text-gray-500 text-lg">Your cart is empty.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {cart.map(item => {
            const availableStock = getAvailableStock(item.id);
            
            return (
              <div key={item.id} className="bg-white rounded-lg shadow-md p-6 mb-4">
                <div className="flex items-center space-x-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded"
                  />
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold">{item.name}</h3>
                    <p className="text-gray-600">${item.price}</p>
                    <p className="text-sm text-gray-500">
                      Available in stock: {availableStock}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleDecreaseQuantity(item.id, item.quantity)}
                      className="bg-gray-200 w-8 h-8 rounded flex items-center justify-center hover:bg-gray-300 text-lg font-bold"
                    >
                      -
                    </button>
                    <span className="w-12 text-center font-semibold text-lg">{item.quantity}</span>
                    <button
                      onClick={() => handleIncreaseQuantity(item.id)}
                      disabled={availableStock <= 0}
                      className={`w-8 h-8 rounded flex items-center justify-center text-lg font-bold ${
                        availableStock <= 0
                          ? 'bg-gray-200 cursor-not-allowed text-gray-400'
                          : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
                      }`}
                    >
                      +
                    </button>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-semibold">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:text-red-700 mt-2 text-sm"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6 h-fit">
          <h2 className="text-xl font-bold mb-4">Order Summary</h2>
          <div className="space-y-2 mb-4">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>$0.00</span>
            </div>
            <div className="flex justify-between">
              <span>Tax</span>
              <span>${(total * 0.1).toFixed(2)}</span>
            </div>
            <hr />
            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span>${(total * 1.1).toFixed(2)}</span>
            </div>
          </div>
          <button className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 font-semibold">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;