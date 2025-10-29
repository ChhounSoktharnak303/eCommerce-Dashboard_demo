import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Link, NavLink } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi'; // We need an icon library for the menu

const Header = () => {
  const { user, logout, cart } = useApp();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // This function helps style the active navigation link on DESKTOP
  const navLinkClasses = ({ isActive }) =>
    `font-medium text-lg pb-1 ${
      isActive
        ? 'text-blue-600 border-b-2 border-blue-600'
        : 'text-gray-600 hover:text-blue-600 transition-colors duration-300'
    }`;

  // This function helps style the active navigation link on MOBILE
  const mobileNavLinkClasses = ({ isActive }) =>
    `block py-3 px-4 text-lg font-semibold ${
      isActive
        ? 'bg-blue-50 text-blue-700'
        : 'text-gray-700 hover:bg-gray-100'
    }`;
  
  // Helper to close the menu when a link is clicked
  const handleMobileLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 shadow-md backdrop-blur-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          
          {/* === Logo === */}
          <Link to="/" className="text-3xl font-extrabold text-gray-900 font-poppins">
            NAK Store
          </Link>

          {/* === Main Navigation (Desktop) === */}
          <nav className="hidden md:flex items-center space-x-8">
            <NavLink to="/" className={navLinkClasses}>Home</NavLink>
            <NavLink to="/products" className={navLinkClasses}>Products</NavLink>
            <NavLink to="/about" className={navLinkClasses}>About Us</NavLink>
            <NavLink to="/contact" className={navLinkClasses}>Contact</NavLink>
          </nav>

          {/* === Actions (Cart & Auth) - Right Side === */}
        
          {/* === Actions (Cart & Auth) - Right Side === */}
          <div className="flex items-center space-x-5">
            <Link to="/cart" className="relative text-gray-600 hover:text-blue-600 transition-colors">
              {}
              <img 
                src="https://gallery.yopriceville.com/var/albums/Free-Clipart-Pictures/Sale-Stickers-PNG/Shopping_Cart_Icon_PNG_Clipart.png?m=1629814077" 
                alt="Shopping Cart" 
                className="w-7 h-7" 
              />
              {}

              {cart.length > 0 && (

                <span className="absolute -top-2 -right-3 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center font-semibold">
                  {cart.reduce((total, item) => total + item.quantity, 0)}
                </span>
              )}
            </Link>

            {/* Desktop Auth */}
            <div className="hidden sm:flex items-center space-x-4">
              <span className="w-px h-6 bg-gray-300"></span>
              {user ? (
                <>
                  <Link to="/admin" className="font-medium text-gray-600 hover:text-blue-600 transition-colors">
                    Dashboard
                  </Link>
               
                </>
              ) : (
                <Link
                  to="/admin/login"
                  className="bg-blue-600 text-white px-5 py-2 rounded-md font-semibold text-sm shadow-lg hover:bg-blue-700 transition-all duration-300"
                >
                  Admin Login
                </Link>
              )}
            </div>
            
            {/* === Hamburger Menu Button (Mobile) === */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-700 p-2 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
                aria-label="Toggle main menu"
              >
                {isMobileMenuOpen ? (
                  <HiX className="w-7 h-7" />
                ) : (
                  <HiMenu className="w-7 h-7" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* === Mobile Menu (Dropdown) === */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-200">
          <nav className="flex flex-col pt-2 pb-4">
            <NavLink to="/" className={mobileNavLinkClasses} onClick={handleMobileLinkClick}>Home</NavLink>
            <NavLink to="/products" className={mobileNavLinkClasses} onClick={handleMobileLinkClick}>Products</NavLink>
            <NavLink to="/about" className={mobileNavLinkClasses} onClick={handleMobileLinkClick}>About Us</NavLink>
            <NavLink to="/contact" className={mobileNavLinkClasses} onClick={handleMobileLinkClick}>Contact</NavLink>
            
            {/* Mobile Auth Links */}
            <div className="pt-4 mt-4 border-t border-gray-100 px-4 space-y-3">
              {user ? (
                <>
                  <Link
                    to="/admin"
                    onClick={handleMobileLinkClick}
                    className="block w-full text-left font-medium text-gray-700 hover:text-blue-600"
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      handleMobileLinkClick();
                    }}
                    className="block w-full text-left bg-red-50 text-red-600 px-4 py-2 rounded-md text-sm font-semibold hover:bg-red-100"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  to="/admin/login"
                  onClick={handleMobileLinkClick}
                  className="block w-full text-center bg-blue-600 text-white px-5 py-2 rounded-md font-semibold text-sm shadow-lg hover:bg-blue-700"
                >
                  Admin Login
                </Link>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;