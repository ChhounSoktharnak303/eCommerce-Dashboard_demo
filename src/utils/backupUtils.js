// Utility functions for backing up and restoring product data
export const backupProducts = (products) => {
  try {
    // Save to localStorage (already done in AppContext)
    localStorage.setItem('products_backup', JSON.stringify(products));
    
    // Also save to sessionStorage as an additional backup
    sessionStorage.setItem('products_backup', JSON.stringify(products));
    
    console.log('Products backed up successfully');
    return true;
  } catch (error) {
    console.error('Error backing up products:', error);
    return false;
  }
};

export const restoreProductsFromBackup = () => {
  try {
    // Try to get from localStorage first
    const backup = localStorage.getItem('products_backup');
    if (backup) {
      return JSON.parse(backup);
    }
    
    // If not in localStorage, try sessionStorage
    const sessionBackup = sessionStorage.getItem('products_backup');
    if (sessionBackup) {
      return JSON.parse(sessionBackup);
    }
    
    return null;
  } catch (error) {
    console.error('Error restoring products from backup:', error);
    return null;
  }
};

export const clearProductBackups = () => {
  try {
    localStorage.removeItem('products_backup');
    sessionStorage.removeItem('products_backup');
    console.log('Product backups cleared');
  } catch (error) {
    console.error('Error clearing product backups:', error);
  }
};