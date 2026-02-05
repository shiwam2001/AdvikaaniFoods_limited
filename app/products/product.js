'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import { Filter, Grid, List, Star, ShoppingCart, Eye, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

// Move mockProducts outside component to avoid recreation on every render
const mockProducts = [
  {
    id: 1,
    name: 'Kashmiri Red Chilli Powder',
    category: 'spices',
    description: 'Authentic Kashmiri chilli powder for vibrant color and mild heat',
    price: 299,
    originalPrice: 399,
    rating: 4.8,
    reviewCount: 124,
    image: '/images/products/kashmiri-chilli.jpg',
    tags: ['Bestseller', 'Organic'],
    dietary: ['gluten-free', 'vegan', 'vegetarian'],
    inStock: true,
    weight: '200g',
  },
  // ... rest of your mock products data (same as before)
  {
    id: 2,
    name: 'Instant Biryani Masala',
    category: 'ready-to-cook',
    description: 'Perfect blend of 21 spices for authentic biryani in minutes',
    price: 189,
    originalPrice: 249,
    rating: 4.9,
    reviewCount: 89,
    image: '/images/products/biryani-masala.jpg',
    tags: ['New', 'Quick Prep'],
    dietary: ['vegetarian'],
    inStock: true,
    weight: '100g',
  },
  {
    id: 3,
    name: 'Murukku (Chakli) Mix',
    category: 'snacks',
    description: 'Traditional South Indian snack mix, just add water and fry',
    price: 159,
    originalPrice: 199,
    rating: 4.7,
    reviewCount: 56,
    image: '/images/products/murukku-mix.jpg',
    tags: ['Festive Special'],
    dietary: ['vegetarian'],
    inStock: true,
    weight: '500g',
  },
  {
    id: 4,
    name: 'Ayurvedic Immunity Tea',
    category: 'beverages',
    description: 'Herbal tea blend with tulsi, turmeric, and ginger',
    price: 349,
    originalPrice: 449,
    rating: 4.6,
    reviewCount: 203,
    image: '/images/products/immunity-tea.jpg',
    tags: ['Immunity Booster', 'Ayurvedic'],
    dietary: ['vegan', 'gluten-free', 'organic'],
    inStock: false,
    weight: '100g',
  },
  {
    id: 5,
    name: 'Sugar-free Mysore Pak',
    category: 'sweets',
    description: 'Traditional Indian sweet made with sugar alternatives',
    price: 449,
    originalPrice: 599,
    rating: 4.5,
    reviewCount: 42,
    image: '/images/products/mysore-pak.jpg',
    tags: ['Sugar-free', 'Diabetic Friendly'],
    dietary: ['sugar-free', 'vegetarian'],
    inStock: true,
    weight: '250g',
  },
  {
    id: 6,
    name: 'Ready-to-Eat Paneer Butter Masala',
    category: 'ready-to-cook',
    description: 'Restaurant style paneer butter masala, heat and serve',
    price: 199,
    originalPrice: 249,
    rating: 4.8,
    reviewCount: 167,
    image: '/images/products/paneer-butter-masala.jpg',
    tags: ['Ready in 5 mins', 'Bestseller'],
    dietary: ['vegetarian'],
    inStock: true,
    weight: '300g',
  },
  {
    id: 7,
    name: 'Organic Turmeric Powder',
    category: 'spices',
    description: '100% organic turmeric with high curcumin content',
    price: 279,
    originalPrice: 349,
    rating: 4.9,
    reviewCount: 312,
    image: '/images/products/turmeric.jpg',
    tags: ['Organic', 'Premium'],
    dietary: ['gluten-free', 'vegan', 'organic'],
    inStock: true,
    weight: '200g',
  },
  {
    id: 8,
    name: 'Masala Chai Concentrate',
    category: 'beverages',
    description: 'Authentic masala chai concentrate, just add milk',
    price: 299,
    originalPrice: 399,
    rating: 4.7,
    reviewCount: 98,
    image: '/images/products/chai-concentrate.jpg',
    tags: ['Ready to Drink', 'Artisanal'],
    dietary: ['vegetarian'],
    inStock: true,
    weight: '500ml',
  },
];

// Move static data outside component
const categories = [
  { id: 'spices', label: 'Spices & Masalas' },
  { id: 'ready-to-cook', label: 'Ready-to-Cook' },
  { id: 'snacks', label: 'Snacks' },
  { id: 'beverages', label: 'Beverages' },
  { id: 'sweets', label: 'Sweet Treats' },
  { id: 'special-diets', label: 'Special Diets' },
  { id: 'organic', label: 'Organic' },
  { id: 'regional', label: 'Regional Specialties' },
];

const dietaryOptions = [
  { id: 'gluten-free', label: 'Gluten Free' },
  { id: 'vegan', label: 'Vegan' },
  { id: 'vegetarian', label: 'Vegetarian' },
  { id: 'sugar-free', label: 'Sugar Free' },
  { id: 'organic', label: 'Organic Certified' },
];

const ProductsComponent = () => {
  // Initialize state with mockProducts directly to avoid useEffect
  const [products] = useState(mockProducts);
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('featured');
  const [filters, setFilters] = useState({
    categories: [],
    priceRange: [0, 5000],
    rating: 0,
    availability: 'all',
    dietary: [],
  });

  // Use useMemo to compute filtered products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Apply filters
    if (filters.categories.length > 0) {
      result = result.filter(product => 
        filters.categories.includes(product.category)
      );
    }

    // Price filter
    result = result.filter(product => 
      product.price >= filters.priceRange[0] && 
      product.price <= filters.priceRange[1]
    );

    // Rating filter
    if (filters.rating > 0) {
      result = result.filter(product => product.rating >= filters.rating);
    }

    // Availability filter
    if (filters.availability === 'in-stock') {
      result = result.filter(product => product.inStock);
    } else if (filters.availability === 'out-of-stock') {
      result = result.filter(product => !product.inStock);
    }

    // Dietary filter
    if (filters.dietary.length > 0) {
      result = result.filter(product =>
        filters.dietary.some(diet => product.dietary.includes(diet))
      );
    }

    // Apply sorting
    switch (sortBy) {
      case 'price-low-high':
        return [...result].sort((a, b) => a.price - b.price);
      case 'price-high-low':
        return [...result].sort((a, b) => b.price - a.price);
      case 'rating':
        return [...result].sort((a, b) => b.rating - a.rating);
      case 'popular':
        return [...result].sort((a, b) => b.reviewCount - a.reviewCount);
      default:
        return result;
    }
  }, [products, filters, sortBy]);

  // Event handlers with useCallback for optimization
  const handleCategoryChange = useCallback((categoryId) => {
    setFilters(prev => ({
      ...prev,
      categories: prev.categories.includes(categoryId)
        ? prev.categories.filter(id => id !== categoryId)
        : [...prev.categories, categoryId]
    }));
  }, []);

  const handleDietaryChange = useCallback((dietId) => {
    setFilters(prev => ({
      ...prev,
      dietary: prev.dietary.includes(dietId)
        ? prev.dietary.filter(id => id !== dietId)
        : [...prev.dietary, dietId]
    }));
  }, []);

  const handlePriceChange = useCallback((value) => {
    setFilters(prev => ({
      ...prev,
      priceRange: value
    }));
  }, []);

  const handleAvailabilityChange = useCallback((value) => {
    setFilters(prev => ({
      ...prev,
      availability: value
    }));
  }, []);

  const handleRatingChange = useCallback((rating) => {
    setFilters(prev => ({
      ...prev,
      rating: prev.rating === rating ? 0 : rating
    }));
  }, []);

  const clearAllFilters = useCallback(() => {
    setFilters({
      categories: [],
      priceRange: [0, 5000],
      rating: 0,
      availability: 'all',
      dietary: [],
    });
  }, []);

  const handleAddToCart = useCallback((productId) => {
    console.log('Added to cart:', productId);
    // Add to cart logic here
  }, []);

  const handleQuickView = useCallback((productId) => {
    console.log('Quick view:', productId);
    // Quick view logic here
  }, []);

  const handleWishlist = useCallback((productId) => {
    console.log('Added to wishlist:', productId);
    // Wishlist logic here
  }, []);

  // Star rating component
  const StarRating = useCallback(({ rating }) => {
    return (
      <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < Math.floor(rating)
                ? 'fill-amber-500 text-amber-500'
                : i < rating
                ? 'fill-amber-300 text-amber-300'
                : 'fill-gray-200 text-gray-200'
            }`}
          />
        ))}
        <span className="ml-2 text-sm text-gray-600">({rating})</span>
      </div>
    );
  }, []);

  // Render product card
  const renderProductCard = useCallback((product) => (
    <Card 
      key={product.id} 
      className={`overflow-hidden border-2 hover:border-amber-300 transition-all duration-300 hover:shadow-xl group ${
        viewMode === 'list' ? 'flex flex-col sm:flex-row' : ''
      }`}
    >
      {/* Product Image */}
      <div className={`relative ${
        viewMode === 'list' ? 'sm:w-1/3' : 'h-48'
      }`}>
        <div className="w-full h-full bg-gradient-to-br from-amber-100 to-amber-50 flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl mb-2">🌶️</div>
            <div className="text-sm text-gray-600">Product Image</div>
          </div>
        </div>
        
        {/* Tags */}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {product.tags.map((tag) => (
            <Badge 
              key={tag}
              className="bg-amber-600 text-white text-xs"
            >
              {tag}
            </Badge>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            size="icon"
            variant="outline"
            className="bg-white hover:bg-amber-50 hover:text-amber-700"
            onClick={() => handleQuickView(product.id)}
          >
            <Eye className="w-4 h-4" />
          </Button>
          <Button
            size="icon"
            variant="outline"
            className="bg-white hover:bg-amber-50 hover:text-amber-700"
            onClick={() => handleWishlist(product.id)}
          >
            <Heart className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Product Info */}
      <CardContent className={`p-6 ${
        viewMode === 'list' ? 'sm:w-2/3' : ''
      }`}>
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="font-bold text-lg text-gray-900 mb-1">
              {product.name}
            </h3>
            <p className="text-gray-600 text-sm mb-3">
              {product.description}
            </p>
          </div>
          {!product.inStock && (
            <Badge variant="outline" className="bg-red-50 text-red-600">
              Out of Stock
            </Badge>
          )}
        </div>

        {/* Rating */}
        <div className="mb-4">
          <StarRating rating={product.rating} />
          <span className="text-sm text-gray-500 ml-2">
            ({product.reviewCount} reviews)
          </span>
        </div>

        {/* Dietary Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {product.dietary.map((diet) => (
            <Badge 
              key={diet}
              variant="outline"
              className="text-xs bg-emerald-50 text-emerald-700 border-emerald-200"
            >
              {diet.replace('-', ' ')}
            </Badge>
          ))}
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mb-4">
          <span className="text-2xl font-bold text-gray-900">
            ₹{product.price}
          </span>
          {product.originalPrice > product.price && (
            <>
              <span className="text-gray-500 line-through">
                ₹{product.originalPrice}
              </span>
              <Badge className="bg-green-600">
                Save ₹{product.originalPrice - product.price}
              </Badge>
            </>
          )}
          <span className="text-gray-500 text-sm ml-auto">
            {product.weight}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button
            className="flex-1 bg-gradient-to-r from-amber-600 to-amber-800 hover:from-amber-700 hover:to-amber-900"
            onClick={() => handleAddToCart(product.id)}
            disabled={!product.inStock}
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            {product.inStock ? 'Add to Cart' : 'Out of Stock'}
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => handleQuickView(product.id)}
          >
            <Eye className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  ), [viewMode, handleAddToCart, handleQuickView, handleWishlist, StarRating]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Premium Products
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discover authentic Indian flavors crafted with love and tradition. 
            Each product is carefully sourced and prepared to bring you the best of Indian cuisine.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Filter className="w-5 h-5 text-amber-600" />
                  <h2 className="text-xl font-bold text-gray-900">Filters</h2>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={clearAllFilters}
                  className="text-gray-600 hover:text-amber-700"
                >
                  Clear All
                </Button>
              </div>

              {/* Categories */}
              <div className="mb-8">
                <h3 className="font-semibold text-gray-900 mb-3">Categories</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <div key={category.id} className="flex items-center">
                      <Checkbox
                        id={`cat-${category.id}`}
                        checked={filters.categories.includes(category.id)}
                        onCheckedChange={() => handleCategoryChange(category.id)}
                      />
                      <Label
                        htmlFor={`cat-${category.id}`}
                        className="ml-2 text-gray-700 cursor-pointer hover:text-amber-700"
                      >
                        {category.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <Separator className="my-6" />

              {/* Price Range */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold text-gray-900">Price Range</h3>
                  <span className="text-sm font-medium text-amber-600">
                    ₹{filters.priceRange[0]} - ₹{filters.priceRange[1]}
                  </span>
                </div>
                <Slider
                  defaultValue={[0, 5000]}
                  max={5000}
                  step={100}
                  value={filters.priceRange}
                  onValueChange={handlePriceChange}
                  className="w-full"
                />
                <div className="flex justify-between mt-2 text-sm text-gray-500">
                  <span>₹0</span>
                  <span>₹5000</span>
                </div>
              </div>

              <Separator className="my-6" />

              {/* Dietary Preferences */}
              <div className="mb-8">
                <h3 className="font-semibold text-gray-900 mb-3">Dietary Preferences</h3>
                <div className="space-y-2">
                  {dietaryOptions.map((diet) => (
                    <div key={diet.id} className="flex items-center">
                      <Checkbox
                        id={`diet-${diet.id}`}
                        checked={filters.dietary.includes(diet.id)}
                        onCheckedChange={() => handleDietaryChange(diet.id)}
                      />
                      <Label
                        htmlFor={`diet-${diet.id}`}
                        className="ml-2 text-gray-700 cursor-pointer hover:text-amber-700"
                      >
                        {diet.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <Separator className="my-6" />

              {/* Rating Filter */}
              <div className="mb-8">
                <h3 className="font-semibold text-gray-900 mb-3">Minimum Rating</h3>
                <div className="space-y-2">
                  {[4.5, 4, 3, 2].map((rating) => (
                    <Button
                      key={rating}
                      variant={filters.rating === rating ? "default" : "outline"}
                      size="sm"
                      className="w-full justify-start"
                      onClick={() => handleRatingChange(rating)}
                    >
                      <StarRating rating={rating} />
                      <span className="ml-2">& above</span>
                    </Button>
                  ))}
                </div>
              </div>

              <Separator className="my-6" />

              {/* Availability */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Availability</h3>
                <div className="space-y-2">
                  {[
                    { id: 'all', label: 'All Products' },
                    { id: 'in-stock', label: 'In Stock Only' },
                    { id: 'out-of-stock', label: 'Out of Stock' }
                  ].map((option) => (
                    <div key={option.id} className="flex items-center">
                      <input
                        type="radio"
                        id={`availability-${option.id}`}
                        name="availability"
                        checked={filters.availability === option.id}
                        onChange={() => handleAvailabilityChange(option.id)}
                        className="h-4 w-4 text-amber-600 focus:ring-amber-500 border-gray-300"
                      />
                      <Label
                        htmlFor={`availability-${option.id}`}
                        className="ml-2 text-gray-700 cursor-pointer"
                      >
                        {option.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <Button 
                variant="default" 
                className="w-full bg-gradient-to-r from-amber-600 to-amber-800 hover:from-amber-700 hover:to-amber-900"
                onClick={() => console.log('Filters applied')}
              >
                Apply Filters
              </Button>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            {/* Controls Bar */}
            <div className="bg-white rounded-xl shadow-lg p-4 mb-8">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-4">
                  <span className="text-gray-700 font-medium">
                    {filteredProducts.length} Products Found
                  </span>
                  {filters.categories.length > 0 && (
                    <Badge variant="outline" className="bg-amber-50 text-amber-700">
                      {filters.categories.length} categories
                    </Badge>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  {/* View Toggle */}
                  <div className="flex border rounded-lg">
                    <Button
                      variant={viewMode === 'grid' ? 'default' : 'ghost'}
                      size="sm"
                      onClick={() => setViewMode('grid')}
                      className={`rounded-r-none ${viewMode === 'grid' ? 'bg-amber-600' : ''}`}
                    >
                      <Grid className="w-4 h-4" />
                    </Button>
                    <Button
                      variant={viewMode === 'list' ? 'default' : 'ghost'}
                      size="sm"
                      onClick={() => setViewMode('list')}
                      className={`rounded-l-none ${viewMode === 'list' ? 'bg-amber-600' : ''}`}
                    >
                      <List className="w-4 h-4" />
                    </Button>
                  </div>

                  {/* Sort Dropdown */}
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="featured">Featured</SelectItem>
                      <SelectItem value="popular">Most Popular</SelectItem>
                      <SelectItem value="rating">Highest Rated</SelectItem>
                      <SelectItem value="price-low-high">Price: Low to High</SelectItem>
                      <SelectItem value="price-high-low">Price: High to Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Products Grid/List */}
            {filteredProducts.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-gray-400 mb-4">😔</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-600 mb-6">Try adjusting your filters or browse different categories</p>
                <Button onClick={clearAllFilters} variant="outline">
                  Clear All Filters
                </Button>
              </div>
            ) : (
              <div className={`grid ${
                viewMode === 'grid' 
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                  : 'grid-cols-1 gap-6'
              }`}>
                {filteredProducts.map(renderProductCard)}
              </div>
            )}

            {/* Load More Button */}
            {filteredProducts.length > 0 && (
              <div className="text-center mt-12">
                <Button
                  variant="outline"
                  size="lg"
                  className="px-8 py-6 text-lg border-amber-300 text-amber-700 hover:bg-amber-50"
                  onClick={() => console.log('Load more clicked')}
                >
                  Load More Products
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsComponent;