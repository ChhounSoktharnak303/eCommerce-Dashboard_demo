import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaTelegram } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold mb-4">NAK Store</h3>
            <p className="text-gray-300 mb-4">
              Your one-stop destination for quality products at affordable prices. 
              We're committed to providing the best shopping experience.
            </p>
            <div className="flex space-x-6">
  {/* Facebook */}
  <a 
    href="https://www.facebook.com/chhoun.soktharnak" 
    target="_blank" 
    rel="noopener noreferrer"
    className="text-gray-300 hover:text-blue-500 transition-colors"
  >
    <FaFacebook className="w-6 h-6" />
  </a>

  {/* Instagram */}
  <a 
    href="https://www.instagram.com/at_ke_r/" 
    target="_blank" 
    rel="noopener noreferrer"
    className="text-gray-300 hover:text-pink-500 transition-colors"
  >
    <FaInstagram className="w-6 h-6" />
  </a>

  {/* Telegram */}
  <a 
    href="https://t.me/NAKKKKKKL" 
    target="_blank" 
    rel="noopener noreferrer"
    className="text-gray-300 hover:text-sky-500 transition-colors"
  >
    <FaTelegram className="w-6 h-6" />
  </a>
</div>
          </div>

          {/* Google Map */}
          <div className="lg:col-span-1">
            <h4 className="text-lg font-semibold mb-4">Visit Our Store</h4>
            <div className="bg-gray-700 rounded-lg overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3908.803224416748!2d104.8646488!3d11.5688894!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x310951006ca1498d%3A0x4c8e2cebe3166e7a!2sZKTH%20Associates%20%26%20Partners!5e0!3m2!1sen!2skh!4v1700000000000!5m2!1sen!2skh"
                width="100%"
                height="200"
                style={{ border: 0, borderRadius: '8px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="NAK Store Location - ZKTH Associates & Partners"
                className="w-full h-48"
              ></iframe>
            </div>
            <div className="mt-3 text-sm text-gray-300">
              <p className="font-semibold">📍 ZKTH Associates & Partners</p>
              <p>Phnom Penh, Cambodia</p>
              <a 
                href="https://www.google.com/maps/place/ZKTH+Associates+%26+Partners/@11.568963,104.8672216,21z/data=!4m6!3m5!1s0x310951006ca1498d:0x4c8e2cebe3166e7a!8m2!3d11.5688894!4d104.8672237!16s%2Fg%2F11xtwvn9rs?entry=ttu"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 transition-colors inline-block mt-1"
              >
                View on Google Maps →
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-gray-300 hover:text-white transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-gray-300 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-gray-300 text-sm">
                  ZKTH Associates & Partners<br />
                  Phnom Penh, Cambodia
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <svg className="w-5 h-5 text-gray-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="text-gray-300 text-sm">+855 976089891</span>
              </div>
              <div className="flex items-center space-x-3">
                <svg className="w-5 h-5 text-gray-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="text-gray-300 text-sm">chhounsoktharnak303@agmail.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <svg className="w-5 h-5 text-gray-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-gray-300 text-sm">
                  Mon - Sun: 9:00 AM - 9:00 PM
                </span>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="mt-6">
              <h5 className="text-lg font-semibold mb-3">Newsletter</h5>
              <p className="text-gray-300 text-sm mb-3">
                Subscribe to get updates on new products and offers
              </p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="px-3 py-2 bg-gray-700 text-white rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full text-sm"
                />
                <button className="bg-blue-500 text-white px-4 py-2 rounded-r-lg hover:bg-blue-600 transition-colors text-sm font-semibold">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-300 text-sm">
            © 2024 NAK Store. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="text-gray-300 hover:text-white text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-gray-300 hover:text-white text-sm transition-colors">
              Terms of Service
            </Link>
            <Link to="/shipping" className="text-gray-300 hover:text-white text-sm transition-colors">
              Shipping Info
            </Link>
            <Link to="/returns" className="text-gray-300 hover:text-white text-sm transition-colors">
              Returns
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;