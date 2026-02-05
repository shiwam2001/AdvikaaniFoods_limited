'use client';

import { Star, ShoppingCart, Heart, Eye } from 'lucide-react';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const ProductCard = ({ product, showQuickView = true }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    // Add to cart logic here
    console.log('Added to cart:', product.name);
  };

  const handleWishlist = (e) => {
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  const getCategoryIcon = (category) => {
    switch(category) {
      case 'Spices': return '🌿';
      case 'Ready-to-Cook': return '🍛';
      case 'Condiments': return '🥫';
      case 'Beverages': return '🍵';
      case 'Snacks': return '🥨';
      case 'Sweet Treats': return '🍯';
      default: return '📦';
    }
  };

  return (
    <div 
      className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border border-amber-100 hover:border-amber-200 relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image/Color Area */}
      <div className={`relative h-48 ${product.imageColor} overflow-hidden`}>
        {/* Product Image Placeholder */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-6xl transform group-hover:scale-110 transition-transform duration-300">
            {getCategoryIcon(product.category)}
          </div>
        </div>
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.discount && (
            <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
              -{product.discount}%
            </span>
          )}
          {product.tags.includes('Best Seller') && (
            <span className="bg-amber-500 text-white text-xs font-bold px-2 py-1 rounded-full">
              Best Seller
            </span>
          )}
          {!product.inStock && (
            <span className="bg-gray-500 text-white text-xs font-bold px-2 py-1 rounded-full">
              Out of Stock
            </span>
          )}
        </div>
        
        {/* Action Buttons */}
        <div className={`absolute top-3 right-3 flex flex-col gap-2 transition-all duration-300 ${isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}`}>
          <button 
            onClick={handleWishlist}
            className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:shadow-lg hover:bg-red-50 transition-all"
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
          </button>
          {showQuickView && (
            <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:shadow-lg hover:bg-amber-50 transition-all">
              <Eye className="w-4 h-4 text-gray-600" />
            </button>
          )}
        </div>
        
        {/* Add to Cart Button Overlay */}
        <div className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-4 transition-all duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
          <button 
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`w-full py-2 rounded-lg font-semibold transition-all ${product.inStock ? 'bg-amber-500 hover:bg-amber-600 text-white' : 'bg-gray-400 text-gray-200 cursor-not-allowed'}`}
          >
            {product.inStock ? (
              <span className="flex items-center justify-center">
                <ShoppingCart className="w-4 h-4 mr-2" />
                Add to Cart
              </span>
            ) : (
              'Out of Stock'
            )}
          </button>
        </div>
      </div>
      
      {/* Product Info */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <div>
            <span className="text-xs font-semibold text-amber-700 bg-amber-100 px-2 py-1 rounded">
              {product.category}
            </span>
            {product.subcategory && (
              <span className="text-xs text-gray-500 ml-2">• {product.subcategory}</span>
            )}
          </div>
          
          {/* Rating */}
          <div className="flex items-center bg-amber-50 px-2 py-1 rounded">
            <Star className="w-3 h-3 text-amber-500 fill-current" />
            <span className="text-xs font-medium ml-1">{product.rating}</span>
            <span className="text-xs text-gray-500 ml-1">({product.reviewCount})</span>
          </div>
        </div>
        
        <Link href={`/products/${product.id}`}>
          <h3 className="font-bold text-gray-900 mb-2 hover:text-amber-700 transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>
        
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {product.description}
        </p>
        
        {/* Price */}
        <div className="flex justify-between items-center">
          <div>
            <span className="text-2xl font-bold text-gray-900">₹{product.price}</span>
            {product.originalPrice && (
              <>
                <span className="text-sm text-gray-500 line-through ml-2">₹{product.originalPrice}</span>
                <span className="text-sm text-green-600 font-semibold ml-2">Save ₹{product.originalPrice - product.price}</span>
              </>
            )}
          </div>
          
          {/* Quick Info */}
          <div className="text-right">
            {product.weight && (
              <div className="text-xs text-gray-500">Weight: {product.weight}</div>
            )}
            {product.shelfLife && (
              <div className="text-xs text-gray-500">Shelf: {product.shelfLife}</div>
            )}
          </div>
        </div>
        
        {/* Tags */}
        <div className="flex flex-wrap gap-1 mt-3">
          {product.tags.slice(0, 3).map((tag, index) => (
            <span 
              key={index}
              className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;