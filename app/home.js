"use client";
import Navbar from "./navbar";
import { Star, Leaf, Truck, Zap, Heart, Shield, Award, Clock, CheckCircle, ChevronLeft, ChevronRight, Eye } from "lucide-react";
import Image from "next/image";
import { Facebook, Instagram } from "lucide-react";
import { redirect } from "next/navigation";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { useRef, useEffect } from "react";

export default function Home() {
  const plugin = useRef(
    Autoplay({ delay: 3000, stopOnInteraction: false })
  );

  // Added more products for the carousel
  const featuredProducts = [
    {
      id: 1,
      image: "/chaatmasala.jpeg",
      name: "Chaat Masala",
      category: "Spices",
      price: "₹74/100g",
      rating: 4.8,
      imageColor: "bg-amber-100",
      discount: "10% OFF",
    },
    {
      id: 2,
      name: "Farm Fresh Wheat Flour",
      image: "/wheet.jpeg",
      category: "Ready-to-Cook",
      price: "₹455/10kg",
      rating: 4.6,
      imageColor: "bg-red-100",
      bestseller: true,
    },
    {
      id: 3,
      name: "Shahi Mixture",
      category: "Condiments",
      image: "/mixture.jpeg",
      price: "₹10",
      rating: 4.9,
      imageColor: "bg-yellow-100",
      new: true,
    },
    {
      id: 4,
      name: "Little Buddies Potato Chips",
      category: "Beverages",
      image: "/chips.jpeg",
      price: "₹20",
      rating: 4.7,
      imageColor: "bg-green-100",
    },
    {
      id: 5,
      name: "Premium Garam Masala",
      category: "Spices",
      image: "/chaatmasala.jpeg",
      price: "₹199/200g",
      rating: 4.9,
      imageColor: "bg-orange-100",
      discount: "15% OFF",
    },
    {
      id: 6,
      name: "Instant Sambar Powder",
      category: "Ready-to-Cook",
      image: "/wheet.jpeg",
      price: "₹149/100g",
      rating: 4.7,
      imageColor: "bg-red-50",
      bestseller: true,
    },
    {
      id: 7,
      name: "Mango Pickle",
      category: "Condiments",
      image: "/mixture.jpeg",
      price: "₹249/500g",
      rating: 4.8,
      imageColor: "bg-yellow-50",
    },
    {
      id: 8,
      name: "Masala Chai Tea Bags",
      category: "Beverages",
      image: "/chips.jpeg",
      price: "₹299/25 bags",
      rating: 4.6,
      imageColor: "bg-amber-50",
      new: true,
    },
    {
      id: 9,
      name: "Turmeric Powder",
      category: "Spices",
      image: "/chaatmasala.jpeg",
      price: "₹89/100g",
      rating: 4.9,
      imageColor: "bg-yellow-100",
      discount: "12% OFF",
    },
    {
      id: 10,
      name: "Instant Gulab Jamun Mix",
      category: "Sweets",
      image: "/wheet.jpeg",
      price: "₹129/200g",
      rating: 4.8,
      imageColor: "bg-pink-100",
      bestseller: true,
    },
  ];

  const features = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Made with Love",
      description: "Every product crafted with passion and care",
      details: "Our recipes have been passed down through generations, ensuring authentic taste and quality in every bite.",
    },
    {
      icon: <Leaf className="w-8 h-8" />,
      title: "Organic Certified",
      description: "Sourced from certified organic farms",
      details: "All ingredients are sourced from USDA certified organic farms that follow sustainable farming practices.",
    },
    {
      icon: <Truck className="w-8 h-8" />,
      title: "Free Delivery",
      description: "On orders above ₹499",
      details: "Enjoy free doorstep delivery across India for orders above ₹499. Fast delivery within 3-5 business days.",
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Freshly Packed",
      description: "Vacuum sealed for maximum freshness",
      details: "Each product is vacuum sealed immediately after preparation to lock in freshness, aroma, and nutrients.",
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Award Winning",
      description: "Recognized for excellence in quality",
      details: "Winner of 'Best Traditional Food Brand 2023' and certified by FSSAI for highest quality standards.",
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Traditional Methods",
      description: "Time-honored recipes and techniques",
      details: "We use traditional slow-cooking methods and age-old recipes to preserve authentic flavors and textures.",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Quality Guarantee",
      description: "100% satisfaction or your money back",
      details: "We stand behind every product with a 30-day satisfaction guarantee. If you're not happy, we'll refund you.",
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "No Preservatives",
      description: "100% natural ingredients only",
      details: "Absolutely no artificial colors, flavors, or preservatives. Just pure, natural goodness in every product.",
    },
  ];

  const social = [
    {
      name: "Facebook",
      icon: <Facebook className="w-5 h-5" />,
      link: "https://www.facebook.com/share/17hT63rJQE/?mibextid=wwXIfr",
      color: "bg-blue-600",
      hoverColor: "hover:bg-blue-700",
    },
    {
      name: "Instagram",
      icon: <Instagram className="w-5 h-5" />,
      link: "https://www.instagram.com/advikaanifoods?igsh=ZGNldWJqeWx1M2l1",
      color: "bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500",
      hoverColor: "hover:opacity-90",
    },
  ];

  return (
    <div className="">
      {/* <Navbar /> */}

      {/* Hero Section */}
      <div className="relative">
        <div className="relative w-full h-full md:h-[900px] rounded-1xl overflow-hidden border-b-1 border border-amber-100 bg-gradient-to-br from-white via-amber-50 to-orange-50">
          {/* Subtle background pattern */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f97316' fill-opacity='0.1'%3E%3Cpath d='M50 50c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10c0 5.523-4.477 10-10 10s-10-4.477-10-10 4.477-10 10-10zM10 10c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10c0 5.523-4.477 10-10 10S0 25.523 0 20s4.477-10 10-10zm10 8c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8zm40 40c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          ></div>

          {/* Content Container - Centered */}
          <div className="relative z-10 h-full flex flex-col items-center justify-center  lg:p-12 text-center">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-100 to-orange-100 border border-amber-200 rounded-full px-4   mb-8 shadow-sm">
              <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
              <span className="text-amber-800 font-semibold text-sm">
                Established 2022
              </span>
            </div>

            {/* Main Heading - Centered */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 max-w-4xl mx-auto">
              Welcome to{" "}
              <span className="bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 bg-clip-text text-transparent">
                Advikaani Foods
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-lg md:text-xl text-gray-700 mb-10 max-w-2xl mx-auto leading-relaxed">
              Experience the authentic taste of India with our premium selection
              of traditional food products, crafted with generations of culinary
              expertise.
            </p>

            {/* CTA Buttons - Centered */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <button
               onClick={() => redirect('/products')}
              className="bg-gradient-to-r cursor-pointer from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center group">
                Explore Products
                <svg
                  className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </button>
              <button className="border-2 border-amber-400 text-amber-700 hover:bg-amber-50 px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:border-amber-500">
                Our Story
              </button>
            </div>

            {/* Main Image - Centered */}
            <div className="relative w-full max-w-3xl mx-auto">
              <div className="relative w-full h-74 md:h-92 lg:h-100 mx-auto">
                {/* Decorative background circles */}
                <div className="absolute -inset-6">
                  {/* <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full blur-2xl opacity-60"></div> */}
                  {/* <div className="absolute bottom-0 right-0 w-48 h-48 bg-gradient-to-tl from-red-50 to-orange-50 rounded-full blur-2xl opacity-60"></div> */}
                </div>

                {/* Image Container */}
                <div className="relative w-full h-full rounded-xl  overflow-hidden shadow-xl border-1 border-white">
                  <Image
                    src="/foods.png"
                    alt="Advikaani Foods - Premium Indian Food Products"
                    fill
                    className="object-cover object-center "
                    sizes="(max-width: 968px) 120vw, 70vw"
                    priority
                  />

                  {/* Light overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-white/30 via-transparent to-transparent"></div>
                </div>               
              </div>
            </div>
            {/* Bottom decorative element */}
            <div className="mt-16 flex items-center gap-2 text-gray-500">
              <div className="w-20 h-px bg-gradient-to-r from-transparent via-amber-300 to-transparent"></div>
              <span className="text-sm">Scroll to explore</span>
              <div className="w-20 h-px bg-gradient-to-r from-transparent via-amber-300 to-transparent"></div>
            </div>
          </div>

          {/* Corner accents */}
          <div className="absolute top-6 left-6 w-4 h-4 bg-amber-300 rounded-full opacity-30"></div>
          <div className="absolute top-6 right-6 w-4 h-4 bg-orange-300 rounded-full opacity-30"></div>
          <div className="absolute bottom-6 left-6 w-4 h-4 bg-red-300 rounded-full opacity-30"></div>
          <div className="absolute bottom-6 right-6 w-4 h-4 bg-amber-300 rounded-full opacity-30"></div>
        </div>
      </div>

      {/* Features Section - Updated with Accordion */}
      <section className="py-16 bg-gradient-to-b from-white to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 bg-amber-100 text-amber-800 rounded-full text-sm font-semibold mb-4">
              Why Choose Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Commitment to Excellence
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover what makes Advikaani Foods the trusted choice for authentic Indian flavors
            </p>
          </div>

          {/* Accordion Section */}
          <div className="max-w-4xl mx-auto mb-16">
            <Accordion type="single" collapsible className="w-full">
              {features.slice(0, 4).map((feature, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="mb-4 border border-amber-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow"
                >
                  <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-amber-50">
                    <div className="flex items-center gap-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full flex items-center justify-center text-amber-700">
                        {feature.icon}
                      </div>
                      <div className="text-left">
                        <h3 className="font-bold text-gray-900">{feature.title}</h3>
                        <p className="text-sm text-gray-600">{feature.description}</p>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 py-4 text-gray-600 bg-amber-50/50">
                    {feature.details}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Additional Features Grid */}
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              And So Much More...
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.slice(4).map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 border border-amber-100 hover:border-amber-300 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-amber-100 to-orange-100 text-amber-700 rounded-xl mb-5">
                  {feature.icon}
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm mb-3">
                  {feature.description}
                </p>
                <div className="text-xs text-amber-700 font-medium">
                  {feature.details.split('.')[0]}.
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Carousel Section */}
      <section className="py-16 bg-gradient-to-b from-amber-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full text-sm font-semibold mb-4">
              Popular Picks
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Products
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover our best-selling products loved by thousands of customers nationwide
            </p>
          </div>

          {/* Carousel Container */}
          <div className="relative">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              plugins={[plugin.current]}
              className="w-full"
            >
              <CarouselContent className="-ml-4">
                {featuredProducts.map((product) => (
                  <CarouselItem 
                    key={product.id} 
                    className="pl-4 basis-full sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
                  >
                    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group h-full">
                      {/* Product Image with Badges */}
                      <div className="relative h-56 overflow-hidden">
                        <div className={`absolute inset-0 ${product.imageColor} flex items-center justify-center`}>
                          <div className="relative w-full h-full">
                            {/* Product Image */}
                            <Image
                              src={product.image}
                              alt={product.name}
                              fill
                              className="object-cover transition-transform duration-500 group-hover:scale-110"
                              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                            />
                            {/* Overlay gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                          </div>
                        </div>
                        
                        {/* Badges */}
                        <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
                          {product.discount && (
                            <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                              {product.discount}
                            </span>
                          )}
                          {product.bestseller && (
                            <span className="bg-amber-500 text-white text-xs font-bold px-2 py-1 rounded">
                              BESTSELLER
                            </span>
                          )}
                          {product.new && (
                            <span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded">
                              NEW
                            </span>
                          )}
                        </div>
                        
                        {/* Quick action buttons */}
                        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col gap-2">
                          <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-amber-50 hover:text-amber-600 transition-colors">
                            <Heart className="w-4 h-4" />
                          </button>
                          <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-amber-50 hover:text-amber-600 transition-colors">
                            <Eye className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Product Details */}
                      <div className="p-5">
                        <div className="flex justify-between items-start mb-2">
                          <span className="text-xs font-semibold text-amber-700 bg-amber-100 px-2 py-1 rounded">
                            {product.category}
                          </span>
                          <div className="flex items-center bg-amber-50 px-2 py-1 rounded">
                            <Star className="w-3 h-3 text-amber-500 fill-current" />
                            <span className="ml-1 text-xs font-bold">{product.rating}</span>
                          </div>
                        </div>
                        
                        <h3 className="font-bold text-gray-900 text-lg mb-2 line-clamp-1">
                          {product.name}
                        </h3>
                        
                        <div className="flex items-center justify-between mt-4">
                          <div>
                            <span className="text-2xl font-bold text-gray-900">
                              {product.price}
                            </span>
                            {product.discount && (
                              <span className="block text-xs text-gray-500 line-through">
                                Before: ₹{parseInt(product.price.replace(/[^0-9]/g, '')) * 1.1}
                              </span>
                            )}
                          </div>
                          <button 
                            onClick={() => console.log('Add to cart:', product.id)}
                            className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-4 py-2 rounded-lg font-medium hover:from-amber-600 hover:to-orange-600 transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg text-sm"
                          >
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              
              {/* Custom Navigation Buttons */}
              <div className="hidden sm:block">
                <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm border-amber-200 hover:bg-white hover:text-amber-700 shadow-lg" />
                <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm border-amber-200 hover:bg-white hover:text-amber-700 shadow-lg" />
              </div>
              
              {/* Mobile Navigation Dots */}
              <div className="flex justify-center gap-2 mt-8 sm:hidden">
                {featuredProducts.slice(0, 4).map((_, index) => (
                  <button
                    key={index}
                    className="w-2 h-2 rounded-full bg-amber-300 hover:bg-amber-500 transition-colors"
                    onClick={() => console.log('Navigate to slide', index)}
                  />
                ))}
              </div>
            </Carousel>
          </div>

          {/* View All Button */}
          <div className="text-center mt-12">
            <button
              onClick={() => redirect('/products')}
              className="group relative inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-8 py-4 rounded-full font-semibold hover:from-amber-600 hover:to-orange-600 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer overflow-hidden"
            >
              <span className="relative z-10">View All Products</span>
              <ChevronRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-gradient-to-r from-amber-600 to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
            
            {/* Carousel Auto-scroll Indicator */}
            <div className="flex items-center justify-center gap-2 mt-6">
              <div className="w-3 h-3 rounded-full bg-amber-400 animate-pulse"></div>
              <span className="text-sm text-gray-600">Auto-scrolling • Hover to pause</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-amber-700 to-amber-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Join Our Family of Food Lovers
          </h2>
          <p className="text-amber-100 mb-8 text-lg">
            Subscribe to our newsletter and get 15% off your first order, plus
            exclusive recipes and offers.
          </p>
          <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-grow px-6 py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-amber-300 focus:border-transparent"
            />
            <button className="bg-white text-amber-700 px-8 py-3 rounded-full font-semibold hover:bg-amber-50 transition-colors shadow-lg hover:shadow-xl">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center">
                  <span className="font-bold text-xl text-white">A</span>
                </div>
                <div>
                  <h2 className="text-xl font-bold">
                    <span className="text-amber-400">ADVIKAAN</span>
                    <span className="text-white">I</span>
                  </h2>
                  <p className="text-xs text-gray-400">FOODS PVT LTD</p>
                </div>
              </div>
              <p className="text-gray-400">
                Bringing authentic Indian flavors to your kitchen since 2022.
              </p>
            </div>

            <div className="font-bold">
              <h3 className="font-bold text-lg mb-4">Quick Links</h3>
              <ul className="space-y-2">
                {[
                  "Home",
                  "Products",
                  "About Us",
                  "Recipes",
                  "Quality",
                  "Contact",
                ].map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-amber-400 transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="font-bold">
              <h3 className="font-bold text-lg mb-4">Contact Us</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  Reg.off./Mfg:- Khasra No. 280, Khata No. 35 Village Doohri,
                  pilkhuwa, Hapur-245304, Uttar Pradesh
                </li>
                <li>info@advikaanifoods.com</li>
                <li>+91 9997650226</li>
                <li>+91 9456480657</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Follow Us</h3>
              <div className="flex space-x-4">
                {social.map((socialItem) => (
                  <a
                    key={socialItem.name}
                    href={socialItem.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-10 h-10 ${socialItem.color} rounded-full flex items-center justify-center hover:opacity-90 transition-opacity shadow-lg hover:shadow-xl`}
                  >
                    {socialItem.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>
              &copy; {new Date().getFullYear()} Advikaani Foods Pvt Ltd. All
              rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}