import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext.jsx';

const ProductCard = ({ product, showAdminControls = false, onEdit, onDelete }) => {
  const { addToCart, cart } = useApp();

  // Calculate available stock (total stock minus what's in cart)
  const getAvailableStock = () => {
    const cartItem = cart.find(item => item.id === product.id);
    if (cartItem) {
      return product.stock - cartItem.quantity;
    }
    return product.stock;
  };

  const availableStock = getAvailableStock();
  const isOutOfStock = availableStock <= 0;

  // Better placeholder images with product-specific text
  const getProductImage = () => {
    if (product.image && !product.image.includes('placeholder.com')) {
      return product.image;
    }
    
    // Create better placeholder based on product name
    const productName = encodeURIComponent(product.name);
    return `https://via.placeholder.com/400x400/4F46E5/FFFFFF?text=${productName}`;
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isOutOfStock) {
      alert('This product is out of stock!');
      return;
    }
    
    // Add exactly 1 item to cart
    addToCart(product);
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete "${product.name}"?`)) {
      if (onDelete) {
        onDelete(product.id);
      }
    }
  };

  const handleEdit = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onEdit) {
      onEdit(product);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100">
      {/* Product Image with Link to Details */}
      <Link to={`/products/${product.id}`} className="block overflow-hidden">
        <div className="relative aspect-square bg-gradient-to-br from-gray-50 to-gray-100">
          <img
            src={getProductImage()}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            onError={(e) => {
              e.target.src = `https://via.placeholder.com/400x400/4F46E5/FFFFFF?text=${encodeURIComponent(product.name)}`;
            }}
          />
          {/* Stock Badge */}
          {isOutOfStock && (
            <div className="absolute top-3 right-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
              Out of Stock
            </div>
          )}
          {/* Category Badge */}
          <div className="absolute top-3 left-3 bg-blue-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
            {product.category}
          </div>
        </div>
      </Link>
      
      <div className="p-5">
        {/* Product Name with Link to Details */}
        <Link to={`/products/${product.id}`} className="block group">
          <h3 className="text-lg font-bold text-gray-800 group-hover:text-blue-600 transition-colors line-clamp-2 min-h-[3rem]">
            {product.name}
          </h3>
        </Link>
        
        <p className="text-gray-500 text-sm mt-2 line-clamp-2 min-h-[2.5rem]">
          {product.description}
        </p>

        <div className="flex justify-between items-center mt-4">
          <div>
            <span className="text-2xl font-bold text-blue-600">${product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through ml-2">${product.originalPrice}</span>
            )}
          </div>
          <div className="text-right">
            <span className={`text-sm font-semibold ${isOutOfStock ? 'text-red-500' : 'text-green-600'}`}>
              {availableStock} left
            </span>
            {cart.find(item => item.id === product.id) && (
              <span className="block text-xs text-blue-600 font-medium">
                {cart.find(item => item.id === product.id).quantity} in cart
              </span>
            )}
          </div>
        </div>

        {showAdminControls ? (
          <div className="flex space-x-2 mt-4">
            <button
              onClick={handleEdit}
              className="flex-1 bg-yellow-500 text-white py-2.5 px-4 rounded-lg hover:bg-yellow-600 transition-all duration-200 font-semibold shadow-sm hover:shadow-md"
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              className="flex-1 bg-red-500 text-white py-2.5 px-4 rounded-lg hover:bg-red-600 transition-all duration-200 font-semibold shadow-sm hover:shadow-md"
            >
              Delete
            </button>
          </div>
        ) : (
          <div className="space-y-2 mt-4">
            <button
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              className={`w-full py-3 px-4 rounded-lg transition-all duration-200 font-semibold shadow-sm hover:shadow-md ${
                isOutOfStock
                  ? 'bg-gray-300 cursor-not-allowed text-gray-500'
                  : 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white transform hover:-translate-y-0.5'
              }`}
            >
              {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
            </button>
            
            <Link 
              to={`/products/${product.id}`}
              className="block w-full text-center text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors py-2 border border-blue-200 rounded-lg hover:bg-blue-50"
            >
              Quick View
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;