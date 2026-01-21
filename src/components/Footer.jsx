import React from 'react';

/**
 * Footer Component
 * Main footer with links and information
 */
const Footer = () => {
  return (
    <footer className="bg-amazon-dark text-white mt-12">
      {/* Main Footer Content */}
      <div className="grid grid-cols-4 gap-8 px-6 py-8">
        <div>
          <h4 className="font-bold mb-4">Get to Know Us</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-amazon-orange transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-amazon-orange transition-colors">Careers</a></li>
            <li><a href="#" className="hover:text-amazon-orange transition-colors">Press Releases</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4">Connect with Us</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-amazon-orange transition-colors">Facebook</a></li>
            <li><a href="#" className="hover:text-amazon-orange transition-colors">Twitter</a></li>
            <li><a href="#" className="hover:text-amazon-orange transition-colors">Instagram</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4">Make Money with Us</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-amazon-orange transition-colors">Sell on AmazonRL</a></li>
            <li><a href="#" className="hover:text-amazon-orange transition-colors">Advertise Your Products</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4">Help</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-amazon-orange transition-colors">Your Account</a></li>
            <li><a href="#" className="hover:text-amazon-orange transition-colors">Returns Center</a></li>
            <li><a href="#" className="hover:text-amazon-orange transition-colors">Contact Us</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-600 px-6 py-4 text-center">
        <p className="text-sm text-gray-400">
          © 2024 RL-E-Commerce Platform. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
