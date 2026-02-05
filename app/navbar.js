'use client';

import { useState } from 'react';
import { Menu, X, ShoppingCart, Search, Phone, MapPin, Heart, Gift, TrendingUp } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const pathname = usePathname();

  // Remove useEffect and calculate activeLink directly from pathname
  const activeLink = pathname;

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'Products', href: '/products', hasDropdown: true },
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Recipes', href: '/recipes' },
  ];

  const productCategories = [
    'Spices & Masalas',
    'Ready-to-Cook',
    'Snacks',
    'Beverages',
    'Sweet Treats',
    'Special Diets',
    'Organic Range',
    'Regional Specialties',
  ];

  const isActive = (href) => {
    return activeLink === href ? 'text-amber-700 font-semibold' : 'text-gray-700';
  };

  // New icons to replace Account
  const rightIcons = [
    { icon: <Phone className="w-5 h-5" />, label: 'Call Us', href: 'tel:+919997650226' },
    { icon: <Heart className="w-5 h-5" />, label: 'Wishlist', href: '/wishlist' },
    { icon: <Gift className="w-5 h-5" />, label: 'Offers', href: '/offers' },
  ];

  // Handle navigation click
  const handleNavClick = (href) => {
    // You can add any additional logic here if needed
    // For example: tracking analytics, closing mobile menu, etc.
    if (isOpen) {
      setIsOpen(false);
    }
    setDropdownOpen(false);
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <div className="relative h-12 w-auto">
                <Image
                  src="/advikaani_logo_final_copy-1.png"
                  alt="Advikaani Foods Pvt Ltd"
                  width={160}
                  height={48}
                  className="object-contain h-full w-auto"
                  priority
                />
                <div className="sr-only">
                  Advikaani Foods Pvt Ltd
                </div>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <div key={item.label} className="relative group" onMouseLeave={() => setDropdownOpen(false)}>
                {item.hasDropdown ? (
                  <button
                    onMouseEnter={() => setDropdownOpen(true)}
                    className={`${isActive(item.href)} hover:text-amber-700 font-medium transition-colors duration-200 flex items-center focus:outline-none`}
                  >
                    {item.label}
                    <TrendingUp className="ml-1 w-4 h-4" />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className={`${isActive(item.href)} hover:text-amber-700 font-medium transition-colors duration-200`}
                    onClick={() => handleNavClick(item.href)}
                  >
                    {item.label}
                  </Link>
                )}
                
                {/* Dropdown for Products */}
                {item.hasDropdown && dropdownOpen && (
                  <div 
                    className="absolute left-0 mt-2 w-72 bg-white shadow-xl rounded-xl py-3 z-50 border border-amber-100"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <div className="px-4 py-2 border-b border-amber-50">
                      <h4 className="text-sm font-semibold text-amber-800">All Categories</h4>
                    </div>
                    {productCategories.map((category) => (
                      <Link
                        key={category}
                        href={`/products/${category.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`}
                        className="flex items-center gap-2 px-4 py-3 text-gray-700 hover:bg-amber-50 hover:text-amber-700 transition-colors"
                        onClick={() => handleNavClick('/products')}
                      >
                        <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                        {category}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right side icons - Desktop */}
          <div className="hidden lg:flex items-center space-x-6">
            <button className="text-gray-600 hover:text-amber-700 p-2 hover:bg-amber-50 rounded-full transition-colors">
              <Search className="w-5 h-5" />
            </button>
            
            {rightIcons.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                className="text-gray-600 hover:text-amber-700 p-2 hover:bg-amber-50 rounded-full transition-colors relative group"
              >
                {item.icon}
                <div className="absolute -top-1 -right-1 bg-amber-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  !
                </div>
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {item.label}
                </div>
              </Link>
            ))}
            
            <button className="text-gray-600 hover:text-amber-700 p-2 hover:bg-amber-50 rounded-full transition-colors relative">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                3
              </span>
            </button>
            
            <Link
              href="/shop"
              className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white px-6 py-2.5 rounded-full font-medium hover:shadow-xl transition-all duration-300 shadow-lg"
              onClick={() => handleNavClick('/shop')}
            >
              Shop Now
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden text-gray-700 p-2 hover:bg-amber-50 rounded-full transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`lg:hidden bg-white border-t transition-all duration-300 ease-in-out ${isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
        <div className="px-4 pt-2 pb-6 space-y-1">
          {navItems.map((item) => (
            <div key={item.label}>
              {item.hasDropdown ? (
                <div className="border-b border-gray-100 last:border-0">
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className={`${isActive(item.href)} hover:text-amber-700 w-full text-left px-4 py-3 rounded-lg font-medium flex items-center justify-between hover:bg-amber-50`}
                  >
                    <span>{item.label}</span>
                    <TrendingUp className={`w-4 h-4 transform transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {/* Mobile dropdown for Products */}
                  {dropdownOpen && (
                    <div className="ml-4 mb-2 mt-1 space-y-1 border-l-2 border-amber-200 pl-4">
                      {productCategories.map((category) => (
                        <Link
                          key={category}
                          href={`/products/${category.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`}
                          className="block text-gray-600 hover:text-amber-700 py-2.5 px-2 rounded-lg hover:bg-amber-50 transition-colors"
                          onClick={() => {
                            setIsOpen(false);
                            setDropdownOpen(false);
                          }}
                        >
                          <div className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-amber-400 rounded-full"></div>
                            {category}
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href={item.href}
                  className={`${isActive(item.href)} hover:text-amber-700 block px-4 py-3 rounded-lg font-medium hover:bg-amber-50 transition-colors`}
                  onClick={() => {
                    setIsOpen(false);
                    setDropdownOpen(false);
                  }}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}

          {/* Mobile Action Buttons */}
          <div className="pt-4 border-t border-gray-100 space-y-3">
            <div className="grid grid-cols-3 gap-2">
              {rightIcons.map((item, index) => (
                <Link
                  key={index}
                  href={item.href}
                  className="flex flex-col items-center justify-center p-3 text-gray-700 hover:text-amber-700 hover:bg-amber-50 rounded-lg transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {item.icon}
                  <span className="text-xs mt-1">{item.label}</span>
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-3 px-2">
              <button className="flex-1 flex items-center justify-center gap-2 text-gray-600 hover:text-amber-700 p-3 hover:bg-amber-50 rounded-lg transition-colors">
                <Search className="w-5 h-5" />
                <span>Search</span>
              </button>
              
              <Link
                href="/cart"
                className="flex-1 flex items-center justify-center gap-2 text-gray-600 hover:text-amber-700 p-3 hover:bg-amber-50 rounded-lg transition-colors relative"
                onClick={() => setIsOpen(false)}
              >
                <ShoppingCart className="w-5 h-5" />
                <span>Cart</span>
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  3
                </span>
              </Link>
            </div>

            <div className="px-2">
              <Link
                href="/shop"
                className="block w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white py-3.5 rounded-full font-medium text-center hover:shadow-xl transition-all duration-300 shadow-lg"
                onClick={() => setIsOpen(false)}
              >
                Shop Now
              </Link>
            </div>

            {/* Contact Info in Mobile */}
            <div className="px-4 py-3 bg-amber-50 rounded-lg">
              <div className="flex items-center gap-2 text-sm text-gray-700 mb-2">
                <MapPin className="w-4 h-4" />
                <span>Hapur, Uttar Pradesh</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <Phone className="w-4 h-4" />
                <a href="tel:+919997650226" className="hover:text-amber-700">
                  +91 9997650226
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;