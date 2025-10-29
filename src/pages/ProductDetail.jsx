import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';

const ProductDetail = () => {
  const { id } = useParams();
  const { products, addToCart, cart } = useApp();

  // Find the product that matches the ID from the URL
  const product = products.find(p => p.id === parseInt(id));

  // Calculate available stock
  const getAvailableStock = () => {
    const cartItem = cart.find(item => item.id === product.id);
    if (cartItem) {
      return product.stock - cartItem.quantity;
    }
    return product.stock;
  };

  const availableStock = getAvailableStock();
  const isOutOfStock = availableStock <= 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isOutOfStock) {
      alert('This product is out of stock!');
      return;
    }
    
    // Add exactly 1 item to cart - pass the full product object
    addToCart(product);
  };

  // Show a loading or not found message
  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-bold">Product not found</h2>
        <Link to="/products" className="text-blue-500 mt-4 inline-block">
          &larr; Back to all products
        </Link>
      </div>
    );
  }

  // If the product IS found, show its details
  return (
    <div className="bg-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Product Image */}
          <div className="bg-gray-100 rounded-lg p-8 shadow-md">
            <img 
              src={product.image || 'https://placehold.co/500x500?text=Product'} 
              alt={product.name} 
              className="w-full h-full object-contain max-h-[500px]" 
            />
          </div>
          
          {/* Product Details */}
          <div className="font-inter">
            <h1 className="text-4xl font-bold font-poppins text-gray-900 mb-4">{product.name}</h1>
            <p className="text-3xl font-bold text-blue-600 mb-2">${product.price}</p>
            
            {/* Stock Information */}
            <div className="mb-6">
              <p className={`text-lg font-semibold ${isOutOfStock ? 'text-red-600' : 'text-green-600'}`}>
                {isOutOfStock ? 'Out of Stock' : `In Stock: ${availableStock} available`}
              </p>
              {cart.find(item => item.id === product.id) && (
                <p className="text-sm text-gray-600 mt-1">
                  In your cart: {cart.find(item => item.id === product.id).quantity}
                </p>
              )}
            </div>

            {/* Category */}
            <p className="text-lg text-gray-600 mb-4">
              Category: <span className="font-semibold">{product.category}</span>
            </p>
            
            <p className="text-lg text-gray-700 mb-8">
              {product.description || 'No description available for this product. Lorem ipsum dolor sit amet, consectetur adipiscing elit.'}
            </p>
            
            {/* Add to Cart Button */}
            <button 
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              className={`w-full px-8 py-3 rounded-lg text-lg font-semibold shadow-lg transition-all duration-300 ${
                isOutOfStock
                  ? 'bg-gray-400 cursor-not-allowed text-gray-200'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
            </button>

            {/* Back to Products Link */}
            <Link 
              to="/products" 
              className="inline-block mt-4 text-blue-500 hover:text-blue-700 transition-colors"
            >
              &larr; Back to all products
            </Link>
          </div>
        </div>

        {/* Additional Product Information */}
        <div className="mt-16 border-t pt-8">
          <h3 className="text-2xl font-bold mb-6">Product Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold mb-3">Specifications</h4>
              <ul className="space-y-2 text-gray-700">
                <li><strong>Product ID:</strong> #{product.id}</li>
                <li><strong>Category:</strong> {product.category}</li>
                <li><strong>Stock Status:</strong> 
                  <span className={isOutOfStock ? 'text-red-600 ml-2' : 'text-green-600 ml-2'}>
                    {isOutOfStock ? 'Out of Stock' : 'In Stock'}
                  </span>
                </li>
                <li><strong>Available Quantity:</strong> {availableStock}</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-3">Shipping & Returns</h4>
              <ul className="space-y-2 text-gray-700">
                <li>• Free shipping on orders over $50</li>
                <li>• 30-day return policy</li>
                <li>• Secure checkout</li>
                <li>• Customer support 24/7</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;