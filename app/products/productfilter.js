'use client';

import { Filter, X, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { filters } from '../data/products';

const ProductsFilter = ({ 
  onFilterChange,
  activeFilters = {
    categories: [],
    priceRange: null,
    tags: [],
    sortBy: 'featured'
  }
}) => {
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    categories: true,
    price: true,
    tags: false
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleCategoryChange = (category) => {
    const newCategories = activeFilters.categories.includes(category)
      ? activeFilters.categories.filter(c => c !== category)
      : [...activeFilters.categories, category];
    
    onFilterChange({ categories: newCategories });
  };

  const handlePriceRangeChange = (range) => {
    const newPriceRange = activeFilters.priceRange?.label === range.label ? null : range;
    onFilterChange({ priceRange: newPriceRange });
  };

  const handleTagChange = (tag) => {
    const newTags = activeFilters.tags.includes(tag)
      ? activeFilters.tags.filter(t => t !== tag)
      : [...activeFilters.tags, tag];
    
    onFilterChange({ tags: newTags });
  };

  const handleSortChange = (sortBy) => {
    onFilterChange({ sortBy });
  };

  const clearFilters = () => {
    onFilterChange({
      categories: [],
      priceRange: null,
      tags: [],
      sortBy: 'featured'
    });
  };

  const hasActiveFilters = 
    activeFilters.categories.length > 0 || 
    activeFilters.priceRange || 
    activeFilters.tags.length > 0;

  return (
    <>
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden mb-6">
        <button
          onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
          className="flex items-center justify-between w-full p-4 bg-white rounded-lg shadow border"
        >
          <span className="flex items-center">
            <Filter className="w-5 h-5 mr-2" />
            Filters & Sort
            {hasActiveFilters && (
              <span className="ml-2 bg-amber-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {activeFilters.categories.length + activeFilters.tags.length + (activeFilters.priceRange ? 1 : 0)}
              </span>
            )}
          </span>
          {isMobileFilterOpen ? <ChevronUp /> : <ChevronDown />}
        </button>
      </div>

      {/* Filter Panel */}
      <div className={`
        ${isMobileFilterOpen ? 'block' : 'hidden'} 
        lg:block bg-white rounded-xl shadow-lg border p-6
      `}>
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-bold text-lg text-gray-900">Filters</h3>
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="text-sm text-amber-600 hover:text-amber-700 flex items-center"
            >
              <X className="w-4 h-4 mr-1" />
              Clear All
            </button>
          )}
        </div>

        {/* Sort Options */}
        <div className="mb-8">
          <h4 className="font-semibold text-gray-900 mb-3">Sort By</h4>
          <div className="space-y-2">
            {['featured', 'price-low', 'price-high', 'rating', 'newest'].map((option) => (
              <button
                key={option}
                onClick={() => handleSortChange(option)}
                className={`block w-full text-left px-3 py-2 rounded-lg transition-colors ${activeFilters.sortBy === option ? 'bg-amber-100 text-amber-700' : 'hover:bg-gray-100'}`}
              >
                {option === 'featured' && 'Featured'}
                {option === 'price-low' && 'Price: Low to High'}
                {option === 'price-high' && 'Price: High to Low'}
                {option === 'rating' && 'Highest Rated'}
                {option === 'newest' && 'Newest First'}
              </button>
            ))}
          </div>
        </div>

        {/* Categories Filter */}
        <div className="mb-8">
          <button
            onClick={() => toggleSection('categories')}
            className="flex justify-between items-center w-full mb-3"
          >
            <h4 className="font-semibold text-gray-900">Categories</h4>
            {expandedSections.categories ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
          
          {expandedSections.categories && (
            <div className="space-y-2">
              {filters.categories.map((category) => (
                <label key={category} className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={activeFilters.categories.includes(category)}
                    onChange={() => handleCategoryChange(category)}
                    className="hidden"
                  />
                  <div className={`w-5 h-5 rounded border mr-3 flex items-center justify-center ${activeFilters.categories.includes(category) ? 'bg-amber-500 border-amber-500' : 'border-gray-300'}`}>
                    {activeFilters.categories.includes(category) && (
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <span className="text-gray-700">{category}</span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Price Range Filter */}
        <div className="mb-8">
          <button
            onClick={() => toggleSection('price')}
            className="flex justify-between items-center w-full mb-3"
          >
            <h4 className="font-semibold text-gray-900">Price Range</h4>
            {expandedSections.price ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
          
          {expandedSections.price && (
            <div className="space-y-2">
              {filters.priceRanges.map((range) => (
                <label key={range.label} className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="priceRange"
                    checked={activeFilters.priceRange?.label === range.label}
                    onChange={() => handlePriceRangeChange(range)}
                    className="hidden"
                  />
                  <div className={`w-5 h-5 rounded-full border mr-3 flex items-center justify-center ${activeFilters.priceRange?.label === range.label ? 'border-amber-500' : 'border-gray-300'}`}>
                    {activeFilters.priceRange?.label === range.label && (
                      <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                    )}
                  </div>
                  <span className="text-gray-700">{range.label}</span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Tags Filter */}
        <div className="mb-8">
          <button
            onClick={() => toggleSection('tags')}
            className="flex justify-between items-center w-full mb-3"
          >
            <h4 className="font-semibold text-gray-900">Tags</h4>
            {expandedSections.tags ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
          
          {expandedSections.tags && (
            <div className="flex flex-wrap gap-2">
              {filters.tags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => handleTagChange(tag)}
                  className={`px-3 py-1 rounded-full text-sm transition-colors ${activeFilters.tags.includes(tag) ? 'bg-amber-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                >
                  {tag}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Active Filters Display */}
        {hasActiveFilters && (
          <div className="pt-6 border-t">
            <h4 className="font-semibold text-gray-900 mb-3">Active Filters</h4>
            <div className="flex flex-wrap gap-2">
              {activeFilters.categories.map((category) => (
                <span key={category} className="px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-sm flex items-center">
                  {category}
                  <button 
                    onClick={() => handleCategoryChange(category)}
                    className="ml-2 hover:text-amber-900"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
              {activeFilters.priceRange && (
                <span className="px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-sm flex items-center">
                  {activeFilters.priceRange.label}
                  <button 
                    onClick={() => handlePriceRangeChange(activeFilters.priceRange)}
                    className="ml-2 hover:text-amber-900"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {activeFilters.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-sm flex items-center">
                  {tag}
                  <button 
                    onClick={() => handleTagChange(tag)}
                    className="ml-2 hover:text-amber-900"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default ProductsFilter;