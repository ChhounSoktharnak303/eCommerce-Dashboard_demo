/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialProducts, exportProductsToFile, getNextProductId } from '../data/productsData';
import { backupProducts, restoreProductsFromBackup } from '../utils/backupUtils';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // --- Load from localStorage ---
  useEffect(() => {
    const loadData = () => {
      try {
        const savedUser = localStorage.getItem('user');
        const savedProducts = localStorage.getItem('products');
        const savedCart = localStorage.getItem('cart');
        const savedOrders = localStorage.getItem('orders');

        if (savedUser) setUser(JSON.parse(savedUser));

        if (savedProducts) {
          const parsedProducts = JSON.parse(savedProducts);
          setProducts(parsedProducts);
        } else {
          setProducts(initialProducts);
          localStorage.setItem('products', JSON.stringify(initialProducts));
          backupProducts(initialProducts);
        }

        if (savedCart) setCart(JSON.parse(savedCart));
        else localStorage.setItem('cart', JSON.stringify([]));

        if (savedOrders) setOrders(JSON.parse(savedOrders));
        else {
          const sampleOrders = [
            {
              id: 1,
              customerName: 'John Doe',
              products: [
                { id: 1, name: 'Wireless Headphones', price: 99.99, quantity: 1 },
                { id: 2, name: 'Smart Watch', price: 199.99, quantity: 1 },
              ],
              total: 299.98,
              status: 'pending',
              date: '2024-01-15',
            },
          ];
          setOrders(sampleOrders);
          localStorage.setItem('orders', JSON.stringify(sampleOrders));
        }
      } catch (error) {
        console.error('Error loading from localStorage:', error);
        const backup = restoreProductsFromBackup();
        setProducts(backup || initialProducts);
        setCart([]);
        setOrders([]);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  // --- Auto-save ---
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('products', JSON.stringify(products));
      backupProducts(products);
    }
  }, [products, isLoading]);

  useEffect(() => {
    if (!isLoading) localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart, isLoading]);

  useEffect(() => {
    if (!isLoading) localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders, isLoading]);

  // --- Login / Logout ---
  const login = (username, password) => {
    if (username === 'NAK' && password === '007') {
      const adminUser = { username: 'NAK', role: 'admin' };
      setUser(adminUser);
      localStorage.setItem('user', JSON.stringify(adminUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  // --- Add to Cart (Fixed to -1) ---
 const addToCart = (product) => {
  setCart((prevCart) => {
    const existingItem = prevCart.find(item => item.id === product.id);

    if (existingItem) {
      // Add only 1 to existing item quantity
      return prevCart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 } // ✅ only +1
          : item
      );
    } else {
      
      return [...prevCart, { ...product, quantity: 1 }];
    }
  });
};



  const removeFromCart = (productId) => {
    const itemToRemove = cart.find((item) => item.id === productId);
    if (!itemToRemove) return;

    setProducts((prevProducts) =>
      prevProducts.map((p) =>
        p.id === productId
          ? { ...p, stock: p.stock + itemToRemove.quantity }
          : p
      )
    );

    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };


  const updateCartQuantity = (productId, change) => {
    const cartItem = cart.find((item) => item.id === productId);
    const product = products.find((p) => p.id === productId);

    if (!cartItem || !product) return;

    const newQuantity = cartItem.quantity + change;

    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }

    if (change > 0 && product.stock < change) {
      alert(`Only ${product.stock} items available.`);
      return;
    }

    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );

    setProducts((prevProducts) =>
      prevProducts.map((p) =>
        p.id === productId ? { ...p, stock: p.stock - change } : p
      )
    );
  };

  // --- CRUD for Products ---
  const addProduct = (product) => {
    const newProduct = { ...product, id: getNextProductId(products) };
    setProducts((prev) => [...prev, newProduct]);
  };

  const updateProduct = (id, updatedProduct) => {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === id ? { ...updatedProduct, id } : product
      )
    );
  };

  const deleteProduct = (id) => {
    const itemInCart = cart.find((item) => item.id === id);

    if (itemInCart) {
      setProducts((prevProducts) =>
        prevProducts.map((p) =>
          p.id === id ? { ...p, stock: p.stock + itemInCart.quantity } : p
        )
      );
      setCart((prevCart) => prevCart.filter((item) => item.id !== id));
    }

    setProducts((prevProducts) => prevProducts.filter((p) => p.id !== id));
  };

  // --- Export / Reset / Stats ---
  const exportProducts = () => exportProductsToFile(products);

  const resetToInitialProducts = () => {
    if (window.confirm('Reset all products to initial state?')) {
      setProducts(initialProducts);
      localStorage.setItem('products', JSON.stringify(initialProducts));
      backupProducts(initialProducts);
      alert('Products reset successfully.');
    }
  };

  const getProductStats = () => ({
    totalProducts: products.length,
    totalCategories: [...new Set(products.map((p) => p.category))].length,
    totalStock: products.reduce((sum, p) => sum + p.stock, 0),
    totalValue: products.reduce((sum, p) => sum + p.price * p.stock, 0),
  });

  
  const addOrder = (order) => {
    const newOrder = {
      ...order,
      id: orders.length > 0 ? Math.max(...orders.map((o) => o.id)) + 1 : 1,
      date: new Date().toISOString().split('T')[0],
    };
    setOrders((prev) => [...prev, newOrder]);
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === orderId ? { ...order, status } : order))
    );
  };

  const clearCart = () => setCart([]);

  const value = {
    user,
    products,
    cart,
    orders,
    isLoading,
    login,
    logout,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    addProduct,
    updateProduct,
    deleteProduct,
    exportProducts,
    resetToInitialProducts,
    getProductStats,
    addOrder,
    updateOrderStatus,
    clearCart,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
