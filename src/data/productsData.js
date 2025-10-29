/* eslint-disable no-unused-vars */

// This file serves as a backup and initial data source for products
export const initialProducts = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 99.99,
    image: "https://via.placeholder.com/300x300?text=Headphones",
    category: "Electronics",
    description: "High-quality wireless headphones with noise cancellation",
    stock: 15
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 199.99,
    image: "https://via.placeholder.com/300x300?text=Smart+Watch",
    category: "Electronics",
    description: "Feature-rich smartwatch with health monitoring",
    stock: 8
  },
  {
    id: 3,
    name: "Running Shoes",
    price: 79.99,
    image: "https://via.placeholder.com/300x300?text=Running+Shoes",
    category: "Sports",
    description: "Comfortable running shoes for all terrains",
    stock: 20
  },
  {
    id: 4,
    name: "Coffee Maker",
    price: 49.99,
    image: "https://via.placeholder.com/300x300?text=Coffee+Maker",
    category: "Home",
    description: "Automatic coffee maker with programmable features",
    stock: 12
  }
];


export const exportProductsToFile = (products) => {
  const dataStr = JSON.stringify(products, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  
  const link = document.createElement('a');
  link.href = URL.createObjectURL(dataBlob);
  link.download = 'nak-store-products.json';
  link.click();
  
  URL.revokeObjectURL(link.href);
};


export const importProductsFromFile = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (event) => {
      try {
        const products = JSON.parse(event.target.result);
        resolve(products);
      } catch (error) {
        reject(new Error('Invalid JSON file'));
      }
    };
    
    reader.onerror = () => reject(new Error('Error reading file'));
    reader.readAsText(file);
  });
};

export const getNextProductId = (products) => {
  return products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
};