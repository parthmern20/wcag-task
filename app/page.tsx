/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
// import React, { useState, useEffect, useRef } from 'react';
// import { Menu, X, Search, Home, ShoppingCart, Clock, Play, Pause, ZoomIn, ZoomOut, MapPin, Phone, Mail } from 'lucide-react';

// export default function OperableDemoPage() {
//   const [cartCount, setCartCount] = useState(0);
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [modalOpen, setModalOpen] = useState(false);
//   const [carouselPaused, setCarouselPaused] = useState(false);
//   const [timeLeft, setTimeLeft] = useState(300);
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const [statusMessage, setStatusMessage] = useState('');
//   const [zoomLevel, setZoomLevel] = useState(1);
//   const firstFocusableRef = useRef<any>(null);

//   // 2.2.1 - Timing Adjustable
//   useEffect(() => {
//     const timer = setInterval(() => {
//       setTimeLeft(prev => prev > 0 ? prev - 1 : 0);
//     }, 1000);
//     return () => clearInterval(timer);
//   }, []);


//   const extendTime = () => {
//     setTimeLeft(prev => prev + 60);
//     setStatusMessage('Session extended by 1 minute');
//     setTimeout(() => setStatusMessage(''), 3000);
//   };

//   // 2.2.2 - Pause, Stop, Hide
//   useEffect(() => {
//     if (!carouselPaused) {
//       const interval = setInterval(() => {
//         setCurrentSlide(prev => (prev + 1) % 3);
//       }, 3000);
//       return () => clearInterval(interval);
//     }
//   }, [carouselPaused]);

//   useEffect(() => {
//     if (modalOpen && firstFocusableRef.current) {
//       firstFocusableRef.current.focus();
//     }
//   }, [modalOpen]);

//   const handleModalKeyDown = (e: any) => {
//     if (e.key === 'Escape') {
//       setModalOpen(false);
//     }
//   };

//   const addToCart = () => {
//     setCartCount(prev => prev + 1);
//     setStatusMessage('Item added to cart');
//     setTimeout(() => setStatusMessage(''), 3000);
//   };

//   const slides = [
//     { title: 'Summer Sale', desc: 'Up to 50% off' },
//     { title: 'New Arrivals', desc: 'Check out latest products' },
//     { title: 'Free Shipping', desc: 'On orders over $50' }
//   ];

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* 2.4.1 - Bypass Blocks */}
//       <a 
//         href="#main-content" 
//         className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded focus:outline-none focus:ring-2 focus:ring-blue-300"
//       >
//         Skip to main content
//       </a>

//       {/* Header */}
//       <header className="bg-white shadow-sm sticky top-0 z-40">
//         <div className="max-w-7xl mx-auto px-4 py-4">
//           <div className="flex items-center justify-between">
//             {/* 2.4.2 - Page Titled */}
//             <div className="flex items-center gap-2">
//               <Home className="w-6 h-6 text-blue-600" />
//               <h1 className="text-xl font-bold">Accessible Shop</h1>
//             </div>

//             {/* 2.2.1 - Timing Adjustable */}
//             <div className="hidden md:flex items-center gap-4">
//               <div className="flex items-center gap-2 text-sm">
//                 <Clock className="w-4 h-4" />
//                 <span>Session: {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</span>
//                 <button
//                   onClick={extendTime}
//                   className="ml-2 px-3 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 >
//                   Extend Time
//                 </button>
//               </div>
//             </div>

//             {/* 2.1.1 - Keyboard & 2.4.7 - Focus Visible */}
//             <div className="flex items-center gap-4">
//               <button
//                 aria-label="Search products"
//                 className="p-2 hover:bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
//               >
//                 <Search className="w-5 h-5" />
//               </button>
              
//               {/* 2.5.3 - Label in Name */}
//               <button
//                 aria-label={`Shopping cart, ${cartCount} items`}
//                 className="p-2 hover:bg-gray-100 rounded-full relative focus:outline-none focus:ring-2 focus:ring-blue-500"
//               >
//                 <ShoppingCart className="w-5 h-5" />
//                 {cartCount > 0 && (
//                   <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-600 text-white text-xs rounded-full flex items-center justify-center">
//                     {cartCount}
//                   </span>
//                 )}
//               </button>

//               <button
//                 onClick={() => setMenuOpen(!menuOpen)}
//                 aria-expanded={menuOpen}
//                 aria-controls="mobile-menu"
//                 aria-label="Toggle navigation menu"
//                 className="p-2 hover:bg-gray-100 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
//               >
//                 {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
//               </button>
//             </div>
//           </div>

//           {/* 2.4.3 - Focus Order & 2.3.2 - Consistent Navigation */}
//           <nav 
//             id="mobile-menu"
//             className={`${menuOpen ? 'block' : 'hidden'} mt-4 space-y-2`}
//             aria-label="Main navigation"
//           >
//             <a href="#home" className="block px-4 py-2 hover:bg-gray-100 rounded focus:outline-none focus:ring-2 focus:ring-blue-500">
//               Home
//             </a>
//             <a href="#products" className="block px-4 py-2 hover:bg-gray-100 rounded focus:outline-none focus:ring-2 focus:ring-blue-500">
//               Products
//             </a>
//             <a href="#about" className="block px-4 py-2 hover:bg-gray-100 rounded focus:outline-none focus:ring-2 focus:ring-blue-500">
//               About Us
//             </a>
//             <a href="#contact" className="block px-4 py-2 hover:bg-gray-100 rounded focus:outline-none focus:ring-2 focus:ring-blue-500">
//               Contact
//             </a>
//           </nav>
//         </div>
//       </header>

//       {/* 4.1.3 - Status Messages */}
//       <div 
//         role="status" 
//         aria-live="polite" 
//         aria-atomic="true"
//         className="sr-only"
//       >
//         {statusMessage}
//       </div>

//       {statusMessage && (
//         <div className="fixed top-20 right-4 bg-green-600 text-white px-4 py-2 rounded shadow-lg z-50">
//           {statusMessage}
//         </div>
//       )}

//       <main id="main-content" className="max-w-7xl mx-auto px-4 py-8">
//         {/* 2.2.2 - Pause, Stop, Hide */}
//         <section aria-label="Promotional carousel" className="mb-8">
//           <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg overflow-hidden">
//             <div className="p-12 text-white text-center">
//               <h2 className="text-3xl font-bold mb-2">{slides[currentSlide].title}</h2>
//               <p className="text-xl">{slides[currentSlide].desc}</p>
//             </div>
            
//             <div className="absolute bottom-4 right-4 flex gap-2">
//               <button
//                 onClick={() => setCarouselPaused(!carouselPaused)}
//                 aria-label={carouselPaused ? 'Play carousel' : 'Pause carousel'}
//                 className="p-2 bg-white bg-opacity-90 rounded-full hover:bg-opacity-100 focus:outline-none focus:ring-2 focus:ring-white"
//               >
//                 {carouselPaused ? <Play className="w-5 h-5" /> : <Pause className="w-5 h-5" />}
//               </button>
//             </div>

//             <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
//               {slides.map((_, idx) => (
//                 <button
//                   key={idx}
//                   onClick={() => setCurrentSlide(idx)}
//                   aria-label={`Go to slide ${idx + 1}`}
//                   aria-current={currentSlide === idx ? 'true' : 'false'}
//                   className={`w-2 h-2 rounded-full focus:outline-none focus:ring-2 focus:ring-white ${
//                     currentSlide === idx ? 'bg-white' : 'bg-white bg-opacity-50'
//                   }`}
//                 />
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* 2.5.1 - Pointer Gestures */}
//         <section className="mb-8 bg-white rounded-lg shadow-md p-6">
//           <h2 className="text-2xl font-bold mb-4">Product Gallery</h2>
//           <div className="space-y-4">
//             <div 
//               className="bg-gray-200 h-64 rounded flex items-center justify-center"
//               style={{ transform: `scale(${zoomLevel})`, transition: 'transform 0.3s' }}
//             >
//               <p className="text-gray-600">Product Image (Zoom: {Math.round(zoomLevel * 100)}%)</p>
//             </div>
            
//             <div className="flex gap-2 justify-center">
//               <button
//                 onClick={() => setZoomLevel(prev => Math.max(0.5, prev - 0.25))}
//                 aria-label="Zoom out"
//                 disabled={zoomLevel <= 0.5}
//                 className="p-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500"
//               >
//                 <ZoomOut className="w-5 h-5" />
//               </button>
//               <button
//                 onClick={() => setZoomLevel(1)}
//                 className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
//               >
//                 Reset
//               </button>
//               <button
//                 onClick={() => setZoomLevel(prev => Math.min(2, prev + 0.25))}
//                 aria-label="Zoom in"
//                 disabled={zoomLevel >= 2}
//                 className="p-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500"
//               >
//                 <ZoomIn className="w-5 h-5" />
//               </button>
//             </div>
//           </div>
//         </section>

//         {/* 2.4.4 - Link Purpose & 2.4.6 - Headings and Labels */}
//         <section className="mb-8 bg-white rounded-lg shadow-md p-6">
//           <h2 className="text-2xl font-bold mb-4">Featured Products</h2>
//           <div className="grid md:grid-cols-3 gap-6">
//             {[1, 2, 3].map((item) => (
//               <article key={item} className="border rounded-lg p-4">
//                 <div className="bg-gray-200 h-48 rounded mb-4 flex items-center justify-center">
//                   <span className="text-gray-500">Product {item}</span>
//                 </div>
//                 <h3 className="font-semibold mb-2">Premium Product {item}</h3>
//                 <p className="text-gray-600 text-sm mb-4">High-quality product with excellent features</p>
//                 <p className="text-xl font-bold mb-4">$99.99</p>
                
//                 {/* 2.5.2 - Pointer Cancellation */}
//                 <button
//                   onClick={addToCart}
//                   className="w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-2"
//                 >
//                   Add to Cart
//                 </button>
                
//                 <a 
//                   href={`#product-${item}`}
//                   className="block text-center text-blue-600 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
//                 >
//                   View details for Product {item}
//                 </a>
//               </article>
//             ))}
//           </div>
//         </section>

//         {/* 2.1.4 - Character Key Shortcuts */}
//         <section className="mb-8 bg-blue-50 rounded-lg p-6">
//           <div className="flex items-center justify-between">
//             <div>
//               <h2 className="text-xl font-bold mb-2">Quick Search</h2>
//               <p className="text-gray-600">Press <kbd className="px-2 py-1 bg-gray-200 rounded text-sm font-mono">Ctrl+K</kbd> to search (not single &quote;S&quote; key)</p>
//             </div>
//             <Search className="w-8 h-8 text-blue-600" />
//           </div>
//         </section>

//         {/* 2.4.5 - Multiple Ways */}
//         <section className="mb-8 bg-white rounded-lg shadow-md p-6">
//           <h2 className="text-2xl font-bold mb-4">Find What You Need</h2>
//           <div className="grid md:grid-cols-3 gap-4">
//             <div className="border rounded-lg p-4">
//               <Search className="w-8 h-8 text-blue-600 mb-2" />
//               <h3 className="font-semibold mb-2">Search</h3>
//               <p className="text-sm text-gray-600 mb-3">Find products quickly</p>
//               <input 
//                 type="search"
//                 placeholder="Search products..."
//                 aria-label="Search products"
//                 className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
//               />
//             </div>
//             <div className="border rounded-lg p-4">
//               <Menu className="w-8 h-8 text-blue-600 mb-2" />
//               <h3 className="font-semibold mb-2">Browse Categories</h3>
//               <p className="text-sm text-gray-600 mb-3">Explore by category</p>
//               <a href="#categories" className="text-blue-600 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 rounded">
//                 View all categories
//               </a>
//             </div>
//             <div className="border rounded-lg p-4">
//               <MapPin className="w-8 h-8 text-blue-600 mb-2" />
//               <h3 className="font-semibold mb-2">Site Map</h3>
//               <p className="text-sm text-gray-600 mb-3">Complete site structure</p>
//               <a href="#sitemap" className="text-blue-600 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 rounded">
//                 View sitemap
//               </a>
//             </div>
//           </div>
//         </section>

//         {/* 2.1.2 - No Keyboard Trap Modal Button */}
//         <section className="mb-8">
//           <button
//             onClick={() => setModalOpen(true)}
//             className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
//           >
//             Open Newsletter Signup (Modal - Press Escape to Close)
//           </button>
//         </section>

//         {/* 2.5.4 - Motion Actuation */}
//         <section className="mb-8 bg-white rounded-lg shadow-md p-6">
//           <h2 className="text-2xl font-bold mb-4">Recent Actions</h2>
//           <div className="space-y-2">
//             <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
//               <span className="text-sm">Added &quote;Product 1&quote; to cart</span>
//               <button
//                 className="px-3 py-1 text-sm bg-gray-200 rounded hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 onClick={() => setStatusMessage('Action undone')}
//               >
//                 Undo
//               </button>
//             </div>
//             <p className="text-xs text-gray-500 mt-2">
//               Tip: Shake device to undo OR use the Undo button above
//             </p>
//           </div>
//         </section>

//         {/* Contact Section */}
//         <section className="mb-8 bg-white rounded-lg shadow-md p-6">
//           <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
//           <div className="space-y-4">
//             <div>
//               <label htmlFor="contact-name" className="block text-sm font-medium mb-1">
//                 Full Name *
//               </label>
//               <input
//                 id="contact-name"
//                 type="text"
//                 autoComplete="name"
//                 className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
//               />
//             </div>

//             <div>
//               <label htmlFor="contact-email" className="block text-sm font-medium mb-1">
//                 Email Address *
//               </label>
//               <input
//                 id="contact-email"
//                 type="email"
//                 autoComplete="email"
//                 className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
//               />
//             </div>

//             <div>
//               <label htmlFor="contact-phone" className="block text-sm font-medium mb-1">
//                 Phone Number
//               </label>
//               <input
//                 id="contact-phone"
//                 type="tel"
//                 autoComplete="tel"
//                 className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
//               />
//             </div>

//             <div>
//               <label htmlFor="contact-message" className="block text-sm font-medium mb-1">
//                 Message *
//               </label>
//               <textarea
//                 id="contact-message"
//                 rows={4}
//                 className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
//               />
//             </div>

//             <button
//               onClick={() => setStatusMessage('Message sent!')}
//               className="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
//             >
//               Send Message
//             </button>
//           </div>
//         </section>
//       </main>

//       {/* Modal - 2.1.2 No Keyboard Trap */}
//       {modalOpen && (
//         <div
//           className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
//           onClick={() => setModalOpen(false)}
//           onKeyDown={handleModalKeyDown}
//         >
//           <div
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby="modal-title"
//             className="bg-white rounded-lg max-w-md w-full p-6"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex items-center justify-between mb-4">
//               <h2 id="modal-title" className="text-2xl font-bold">Newsletter Signup</h2>
//               <button
//                 ref={firstFocusableRef}
//                 onClick={() => setModalOpen(false)}
//                 aria-label="Close dialog"
//                 className="p-2 hover:bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
            
//             <p className="text-gray-600 mb-4">
//               Get 10% off your first order! Subscribe to our newsletter.
//             </p>
            
//             <div className="space-y-4">
//               <div>
//                 <label htmlFor="newsletter-email" className="block text-sm font-medium mb-1">
//                   Email Address
//                 </label>
//                 <input
//                   id="newsletter-email"
//                   type="email"
//                   autoComplete="email"
//                   className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
              
//               <button
//                 onClick={() => {
//                   setModalOpen(false);
//                   setStatusMessage('Subscribed successfully!');
//                 }}
//                 className="w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
//               >
//                 Subscribe
//               </button>
//             </div>
            
//             <p className="text-xs text-gray-500 mt-4">
//               Press Escape to close this dialog
//             </p>
//           </div>
//         </div>
//       )}

//       {/* Footer */}
//       <footer className="bg-gray-800 text-white py-8 px-4 mt-12">
//         <div className="max-w-7xl mx-auto">
//           <div className="grid md:grid-cols-4 gap-8 mb-8">
//             <div>
//               <h3 className="font-bold mb-4">About Us</h3>
//               <ul className="space-y-2">
//                 <li><a href="#story" className="hover:underline focus:outline-none focus:ring-2 focus:ring-white rounded">Our Story</a></li>
//                 <li><a href="#team" className="hover:underline focus:outline-none focus:ring-2 focus:ring-white rounded">Team</a></li>
//                 <li><a href="#careers" className="hover:underline focus:outline-none focus:ring-2 focus:ring-white rounded">Careers</a></li>
//               </ul>
//             </div>
//             <div>
//               <h3 className="font-bold mb-4">Customer Service</h3>
//               <ul className="space-y-2">
//                 <li><a href="#faq" className="hover:underline focus:outline-none focus:ring-2 focus:ring-white rounded">FAQ</a></li>
//                 <li><a href="#shipping" className="hover:underline focus:outline-none focus:ring-2 focus:ring-white rounded">Shipping</a></li>
//                 <li><a href="#returns" className="hover:underline focus:outline-none focus:ring-2 focus:ring-white rounded">Returns</a></li>
//               </ul>
//             </div>
//             <div>
//               <h3 className="font-bold mb-4">Legal</h3>
//               <ul className="space-y-2">
//                 <li><a href="#privacy" className="hover:underline focus:outline-none focus:ring-2 focus:ring-white rounded">Privacy Policy</a></li>
//                 <li><a href="#terms" className="hover:underline focus:outline-none focus:ring-2 focus:ring-white rounded">Terms of Service</a></li>
//               </ul>
//             </div>
//             <div>
//               <h3 className="font-bold mb-4">Connect</h3>
//               <div className="flex items-center gap-2 mb-2">
//                 <Phone className="w-4 h-4" />
//                 <span className="text-sm">1-800-123-4567</span>
//               </div>
//               <div className="flex items-center gap-2">
//                 <Mail className="w-4 h-4" />
//                 <span className="text-sm">info@shop.com</span>
//               </div>
//             </div>
//           </div>
          
//           <div className="border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
//             <p>&copy; 2024 Accessible Shop. All Operable Guidelines Demonstrated.</p>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }


import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Menu, X, Search, Home, ShoppingCart, Clock, Play, Pause, ZoomIn, ZoomOut, MapPin, Phone, Mail, User, Heart, Star, TrendingUp, Package, Shield, Truck, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

export default function OperableDemoPage() {
  const [cartCount, setCartCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [zoomLevel, setZoomLevel] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState(new Set());
  const firstFocusableRef = useRef<any>(null);
  const lastFocusableRef = useRef(null);
  const modalContentRef = useRef<any>(null);

   /* ========================================
     WCAG 4.1.3 (Status Messages) - Level AA
     Announce status changes to screen readers
     ======================================== */
  const announceStatus = useCallback((message: any) => {
    setStatusMessage(message);
    setTimeout(() => setStatusMessage(''), 4000);
  }, []);
  
  /* ========================================
     WCAG 2.2.1 (Timing Adjustable) - Level A
     Timer with warning and ability to extend
     ======================================== */
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev === 60) {
          announceStatus('Warning: Session expiring in 1 minute');
        }
        return prev > 0 ? prev - 1 : 0;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  /* ========================================
     WCAG 2.2.1 (Timing Adjustable) - Level A
     Function to extend time limit
     ======================================== */
  const extendTime = useCallback(() => {
    setTimeLeft(prev => prev + 60);
    announceStatus('Session extended by 1 minute');
  }, []);

  /* ========================================
     WCAG 2.2.2 (Pause, Stop, Hide) - Level A
     Auto-rotating carousel that can be paused
     ======================================== */
  useEffect(() => {
    if (!carouselPaused) {
      const interval = setInterval(() => {
        setCurrentSlide(prev => (prev + 1) % 3);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [carouselPaused]);

  /* ========================================
     WCAG 2.1.2 (No Keyboard Trap) - Level A
     Focus trap for modal with escape functionality
     WCAG 4.1.3 (Status Messages) - Level AA
     ======================================== */
  useEffect(() => {
    if (modalOpen) {
      firstFocusableRef.current?.focus();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [modalOpen]);

  /* ========================================
     WCAG 2.1.2 (No Keyboard Trap) - Level A
     Handle keyboard navigation in modal
     ======================================== */
  const handleModalKeyDown = useCallback((e: any) => {
    if (e.key === 'Escape') {
      setModalOpen(false);
    }
    
    // Focus trap implementation
    if (e.key === 'Tab') {
      const focusableElements = modalContentRef.current?.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      const firstElement = focusableElements?.[0];
      const lastElement = focusableElements?.[focusableElements.length - 1];

      if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault();
        lastElement?.focus();
      } else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault();
        firstElement?.focus();
      }
    }
  }, []);

  /* ========================================
     WCAG 2.5.2 (Pointer Cancellation) - Level A
     Uses click events (up-event) for all interactions
     ======================================== */
  const addToCart = useCallback((productName: any) => {
    setCartCount(prev => prev + 1);
    announceStatus(`${productName} added to cart. Total items: ${cartCount + 1}`);
  }, [cartCount]);

  const toggleFavorite = useCallback((id: any) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(id)) {
        newFavorites.delete(id);
        announceStatus('Removed from favorites');
      } else {
        newFavorites.add(id);
        announceStatus('Added to favorites');
      }
      return newFavorites;
    });
  }, []);

  /* ========================================
     WCAG 1.1.1 (Non-text Content) - Level A
     Product data with descriptive names
     ======================================== */
  const products = [
    { id: 1, name: 'Premium Wireless Headphones', price: 299.99, rating: 4.8, reviews: 1249 },
    { id: 2, name: 'Smart Watch Series X', price: 399.99, rating: 4.9, reviews: 2156 },
    { id: 3, name: 'Ultra-Portable Laptop', price: 1299.99, rating: 4.7, reviews: 892 }
  ];

  const slides = [
    { 
      title: 'Summer Collection 2024', 
      desc: 'Up to 50% off on selected items',
      cta: 'Shop Now',
      gradient: 'from-blue-600 via-purple-600 to-pink-600'
    },
    { 
      title: 'New Arrivals', 
      desc: 'Discover the latest tech innovations',
      cta: 'Explore',
      gradient: 'from-emerald-600 via-teal-600 to-cyan-600'
    },
    { 
      title: 'Free Express Shipping', 
      desc: 'On orders over $99. Limited time offer',
      cta: 'Learn More',
      gradient: 'from-orange-600 via-red-600 to-rose-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* ========================================
          WCAG 2.4.1 (Bypass Blocks) - Level A
          Skip navigation link for keyboard users
          ======================================== */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-6 focus:py-3 focus:bg-blue-600 focus:text-white focus:rounded-lg focus:shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-300 font-semibold transition-all"
      >
        Skip to main content
      </a>

      {/* ========================================
          WCAG 4.1.2 (Name, Role, Value) - Level A
          Semantic header element with proper landmarks
          ======================================== */}
      <header className="bg-white/95 backdrop-blur-md shadow-sm sticky top-0 z-40 border-b border-gray-200">
        {/* Top Bar with Session Timer */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2">
          <div className="max-w-7xl mx-auto px-4 flex items-center justify-between text-sm">
            <div className="flex items-center gap-6">
              {/* ========================================
                  WCAG 1.1.1 (Non-text Content) - Level A
                  Icons with accompanying text
                  ======================================== */}
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4" aria-hidden="true" />
                <span>Free shipping on orders $99+</span>
              </div>
              <div className="hidden md:flex items-center gap-2">
                <Shield className="w-4 h-4" aria-hidden="true" />
                <span>Secure checkout</span>
              </div>
            </div>
            
            {/* ========================================
                WCAG 2.2.1 (Timing Adjustable) - Level A
                Session timer display with extend button
                ======================================== */}
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" aria-hidden="true" />
              <span className="font-medium" aria-live="polite">
                Session: {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
              </span>
              {/* ========================================
                  WCAG 2.1.1 (Keyboard) - Level A
                  WCAG 2.4.7 (Focus Visible) - Level AA
                  Keyboard accessible with visible focus
                  ======================================== */}
              <button
                onClick={extendTime}
                className="ml-2 px-3 py-1 text-xs bg-white/20 hover:bg-white/30 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-white/50"
                aria-label="Extend session time by 1 minute"
              >
                Extend
              </button>
            </div>
          </div>
        </div>

        {/* Main Header */}
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            {/* ========================================
                WCAG 2.4.2 (Page Titled) - Level A
                Clear site branding and title
                ======================================== */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <Home className="w-6 h-6 text-white" aria-hidden="true" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  TechStore Pro
                </h1>
                <p className="text-xs text-gray-500">Premium Electronics</p>
              </div>
            </div>

            {/* ========================================
                WCAG 2.4.5 (Multiple Ways) - Level AA
                Search functionality as alternative navigation
                WCAG 3.3.2 (Labels or Instructions) - Level A
                Search input with proper label
                ======================================== */}
            <div className="hidden md:flex flex-1 max-w-2xl">
              <div className="relative w-full">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products, brands, categories..."
                  aria-label="Search products"
                  className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all"
                />
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" aria-hidden="true" />
                {searchQuery && (
                  /* ========================================
                      WCAG 2.5.3 (Label in Name) - Level A
                      Button label matches its function
                      ======================================== */
                  <button
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>

            {/* ========================================
                WCAG 2.1.1 (Keyboard) - Level A
                WCAG 2.4.7 (Focus Visible) - Level AA
                WCAG 2.5.5 (Target Size) - Level AAA (Enhanced)
                All buttons keyboard accessible with visible focus and adequate size
                ======================================== */}
            <div className="flex items-center gap-2">
              <button
                aria-label="Search"
                className="md:hidden p-3 hover:bg-gray-100 rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* ========================================
                  WCAG 4.1.3 (Status Messages) - Level AA
                  Favorites count communicated to users
                  ======================================== */}
              <button
                aria-label={`Favorites, ${favorites.size} items`}
                className="p-3 hover:bg-gray-100 rounded-xl relative transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <Heart className="w-5 h-5" />
                {favorites.size > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-pink-500 text-white text-xs rounded-full flex items-center justify-center font-bold" aria-hidden="true">
                    {favorites.size}
                  </span>
                )}
              </button>
              
              <button
                aria-label={`Shopping cart, ${cartCount} items`}
                className="p-3 hover:bg-gray-100 rounded-xl relative transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-blue-600 text-white text-xs rounded-full flex items-center justify-center font-bold" aria-hidden="true">
                    {cartCount}
                  </span>
                )}
              </button>

              <button
                aria-label="User account"
                className="hidden md:flex p-3 hover:bg-gray-100 rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <User className="w-5 h-5" />
              </button>

              {/* ========================================
                  WCAG 4.1.2 (Name, Role, Value) - Level A
                  Button state communicated via aria-expanded
                  ======================================== */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                className="p-3 hover:bg-gray-100 rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* ========================================
              WCAG 2.4.5 (Multiple Ways) - Level AA
              WCAG 2.4.4 (Link Purpose in Context) - Level A
              Navigation menu with descriptive links
              ======================================== */}
          {menuOpen && (
            <nav 
              id="mobile-menu"
              className="mt-4 pb-4 border-t pt-4 space-y-2 animate-in slide-in-from-top"
              aria-label="Main navigation"
            >
              {/* ========================================
                  WCAG 2.4.3 (Focus Order) - Level A
                  Links in logical order
                  ======================================== */}
              <a href="#home" className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 group">
                <Home className="w-5 h-5 text-gray-600 group-hover:text-blue-600 transition-colors" aria-hidden="true" />
                <span className="font-medium">Home</span>
              </a>
              <a href="#products" className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 group">
                <Package className="w-5 h-5 text-gray-600 group-hover:text-blue-600 transition-colors" aria-hidden="true" />
                <span className="font-medium">Products</span>
              </a>
              <a href="#trending" className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 group">
                <TrendingUp className="w-5 h-5 text-gray-600 group-hover:text-blue-600 transition-colors" aria-hidden="true" />
                <span className="font-medium">Trending</span>
              </a>
              <a href="#contact" className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 group">
                <Mail className="w-5 h-5 text-gray-600 group-hover:text-blue-600 transition-colors" aria-hidden="true" />
                <span className="font-medium">Contact</span>
              </a>
            </nav>
          )}
        </div>
      </header>

      {/* ========================================
          WCAG 4.1.3 (Status Messages) - Level AA
          Live region for screen reader announcements
          ======================================== */}
      <div 
        role="status" 
        aria-live="polite" 
        aria-atomic="true"
        className="sr-only"
      >
        {statusMessage}
      </div>

      {/* Visual Status Message */}
      {statusMessage && (
        <div className="fixed top-24 right-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-xl shadow-2xl z-50 animate-in slide-in-from-right">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
            <span className="font-medium">{statusMessage}</span>
          </div>
        </div>
      )}

      {/* ========================================
          WCAG 4.1.2 (Name, Role, Value) - Level A
          Semantic main element for content structure
          ======================================== */}
      <main id="main-content" className="max-w-7xl mx-auto px-4 py-8 space-y-12">
        {/* ========================================
            WCAG 2.2.2 (Pause, Stop, Hide) - Level A
            WCAG 2.3.1 (Three Flashes or Below) - Level A
            Auto-rotating carousel with pause control, no flashing
            ======================================== */}
        <section aria-label="Promotional carousel" className="relative">
          <div className={`relative rounded-2xl overflow-hidden shadow-2xl transition-all duration-700`}>
            <div className={`bg-gradient-to-r ${slides[currentSlide].gradient} p-16 text-white relative`}>
              {/* ========================================
                  WCAG 2.4.6 (Headings and Labels) - Level AA
                  Descriptive heading for carousel slide
                  ======================================== */}
              <div className="max-w-2xl space-y-6 relative z-10">
                <h2 className="text-5xl font-bold leading-tight animate-in slide-in-from-bottom">
                  {slides[currentSlide].title}
                </h2>
                <p className="text-2xl text-white/90 animate-in slide-in-from-bottom" style={{ animationDelay: '100ms' }}>
                  {slides[currentSlide].desc}
                </p>
                <button 
                  className="px-8 py-4 bg-white text-gray-900 rounded-xl font-semibold hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl hover:scale-105 focus:outline-none focus:ring-4 focus:ring-white/50 animate-in slide-in-from-bottom"
                  style={{ animationDelay: '200ms' }}
                >
                  {slides[currentSlide].cta}
                  <ArrowRight className="inline-block ml-2 w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" aria-hidden="true"></div>
              <div className="absolute bottom-0 right-32 w-64 h-64 bg-white/5 rounded-full blur-2xl" aria-hidden="true"></div>
            </div>
            
            {/* ========================================
                WCAG 2.2.2 (Pause, Stop, Hide) - Level A
                WCAG 2.5.1 (Pointer Gestures) - Level A
                Carousel controls with button alternatives to gestures
                ======================================== */}
            <div className="absolute bottom-6 right-6 flex items-center gap-3">
              <button
                onClick={() => setCurrentSlide(prev => (prev - 1 + slides.length) % slides.length)}
                aria-label="Previous slide"
                className="p-3 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-all shadow-lg hover:scale-110 focus:outline-none focus:ring-4 focus:ring-white/50"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setCarouselPaused(!carouselPaused)}
                aria-label={carouselPaused ? 'Play carousel' : 'Pause carousel'}
                className="p-3 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-all shadow-lg hover:scale-110 focus:outline-none focus:ring-4 focus:ring-white/50"
              >
                {carouselPaused ? <Play className="w-5 h-5" /> : <Pause className="w-5 h-5" />}
              </button>
              <button
                onClick={() => setCurrentSlide(prev => (prev + 1) % slides.length)}
                aria-label="Next slide"
                className="p-3 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-all shadow-lg hover:scale-110 focus:outline-none focus:ring-4 focus:ring-white/50"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* ========================================
                WCAG 4.1.2 (Name, Role, Value) - Level A
                Slide indicators with aria-current state
                ======================================== */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  aria-label={`Go to slide ${idx + 1} of ${slides.length}`}
                  aria-current={currentSlide === idx ? 'true' : 'false'}
                  className={`transition-all focus:outline-none focus:ring-4 focus:ring-white/50 rounded-full ${
                    currentSlide === idx 
                      ? 'w-8 h-3 bg-white' 
                      : 'w-3 h-3 bg-white/50 hover:bg-white/75'
                  }`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ========================================
            WCAG 2.4.6 (Headings and Labels) - Level AA
            Clear section heading with description
            ======================================== */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Featured Products</h2>
              <p className="text-gray-600 mt-1">Handpicked items just for you</p>
            </div>
            {/* ========================================
                WCAG 2.4.4 (Link Purpose in Context) - Level A
                Descriptive link text
                ======================================== */}
            <a 
              href="#all-products" 
              className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-lg px-3 py-2"
            >
              View all products
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {products.map((product) => (
              /* ========================================
                  WCAG 1.3.1 (Info and Relationships) - Level A
                  Using article element for product cards
                  ======================================== */
              <article key={product.id} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-blue-200">
                <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 h-64 flex items-center justify-center overflow-hidden">
                  <div 
                    className="text-gray-400 transform group-hover:scale-110 transition-transform duration-500"
                  >
                    <Package className="w-24 h-24" aria-hidden="true" />
                  </div>
                  {/* ========================================
                      WCAG 4.1.2 (Name, Role, Value) - Level A
                      Toggle button with aria-pressed state
                      ======================================== */}
                  <button
                    onClick={() => toggleFavorite(product.id)}
                    aria-label={favorites.has(product.id) ? `Remove ${product.name} from favorites` : `Add ${product.name} to favorites`}
                    aria-pressed={favorites.has(product.id)}
                    className="absolute top-4 right-4 p-3 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-all shadow-lg hover:scale-110 focus:outline-none focus:ring-4 focus:ring-pink-300"
                  >
                    <Heart className={`w-5 h-5 ${favorites.has(product.id) ? 'fill-pink-500 text-pink-500' : 'text-gray-600'}`} />
                  </button>
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    {/* ========================================
                        WCAG 2.4.6 (Headings and Labels) - Level AA
                        Product name as heading
                        ======================================== */}
                    <h3 className="font-bold text-lg text-gray-900 group-hover:text-blue-600 transition-colors">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex items-center" role="img" aria-label={`Rating: ${product.rating} out of 5 stars`}>
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} aria-hidden="true" />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600">{product.rating}</span>
                      <span className="text-sm text-gray-400">({product.reviews.toLocaleString()} reviews)</span>
                    </div>
                  </div>

                  {/* ========================================
                      WCAG 1.4.3 (Contrast Minimum) - Level AA
                      Price displayed with sufficient contrast
                      ======================================== */}
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-gray-900">${product.price}</span>
                    <span className="text-sm text-gray-500 line-through">${(product.price * 1.2).toFixed(2)}</span>
                  </div>

                  {/* ========================================
                      WCAG 2.5.3 (Label in Name) - Level A
                      Button text matches accessible name
                      ======================================== */}
                  <button
                    onClick={() => addToCart(product.name)}
                    className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300"
                  >
                    Add to Cart
                  </button>

                  {/* ========================================
                      WCAG 2.4.4 (Link Purpose in Context) - Level A
                      Link purpose clear from text alone
                      ======================================== */}
                  <a
                    href={`product-details-${product.id}`}
                    className="block text-center text-blue-600 hover:text-blue-700 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-lg py-2"
                  >
                    View full details for {product.name}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ========================================
        WCAG 2.5.1 (Pointer Gestures) - Level A
        Zoom controls as button alternatives to pinch gestures
        ======================================== */}
    <section className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Product Gallery</h2>
      <div className="space-y-6">
        <div 
          className="bg-gradient-to-br from-gray-100 to-gray-200 h-96 rounded-xl flex items-center justify-center overflow-hidden"
          style={{ transform: `scale(${zoomLevel})`, transition: 'transform 0.3s ease-out' }}
        >
          <div className="text-center space-y-4">
            <Package className="w-32 h-32 mx-auto text-gray-400" aria-hidden="true" />
            <p className="text-gray-600 font-medium">Zoom Level: {Math.round(zoomLevel * 100)}%</p>
          </div>
        </div>
        
        {/* ========================================
            WCAG 2.1.1 (Keyboard) - Level A
            WCAG 2.5.5 (Target Size) - Level AAA (Enhanced)
            Large buttons (56x56px) keyboard accessible
            ======================================== */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => setZoomLevel(prev => Math.max(0.5, prev - 0.25))}
            aria-label="Zoom out"
            disabled={zoomLevel <= 0.5}
            className="p-4 z-10 bg-gray-900 text-white rounded-xl hover:bg-gray-800 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl hover:scale-105 focus:outline-none focus:ring-4 focus:ring-gray-300"
          >
            <ZoomOut className="w-5 h-5" />
          </button>
          <button
            onClick={() => setZoomLevel(1)}
            className="px-6 py-4 z-10 bg-white border-2 border-gray-300 rounded-xl hover:border-gray-400 transition-all font-medium focus:outline-none focus:ring-4 focus:ring-gray-200"
          >
            Reset View
          </button>
          <button
            onClick={() => setZoomLevel(prev => Math.min(2, prev + 0.25))}
            aria-label="Zoom in"
            disabled={zoomLevel >= 2}
            className="p-4 z-10 bg-gray-900 text-white rounded-xl hover:bg-gray-800 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl hover:scale-105 focus:outline-none focus:ring-4 focus:ring-gray-300"
          >
            <ZoomIn className="w-5 h-5" />
          </button>
        </div>
        <p className="text-center text-sm text-gray-500">
          Use buttons to zoom or pinch on touchscreen devices
        </p>
      </div>
    </section>

    {/* ========================================
        WCAG 2.4.5 (Multiple Ways) - Level AA
        Multiple navigation methods: search, categories, sitemap
        ======================================== */}
    <section className="space-y-6">
      <h2 className="text-3xl font-bold text-gray-900">Find What You're Looking For</h2>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 border-2 border-blue-100 hover:border-blue-300 transition-all shadow-lg hover:shadow-xl group">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
            <Search className="w-8 h-8 text-white" aria-hidden="true" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Smart Search</h3>
          <p className="text-gray-600 mb-4">Instantly find products with our AI-powered search engine</p>
          {/* ========================================
              WCAG 3.3.2 (Labels or Instructions) - Level A
              Input with descriptive placeholder and label
              ======================================== */}
          <input 
            type="search"
            placeholder="Try 'wireless headphones'..."
            aria-label="Product search"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all"
          />
        </div>

        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8 border-2 border-emerald-100 hover:border-emerald-300 transition-all shadow-lg hover:shadow-xl group">
          <div className="w-16 h-16 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
            <Package className="w-8 h-8 text-white" aria-hidden="true" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Browse Categories</h3>
          <p className="text-gray-600 mb-4">Explore our curated collection by category</p>
          <a 
            href="#categories" 
            className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500 rounded-lg px-3 py-2"
          >
            View all categories
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-rose-50 rounded-2xl p-8 border-2 border-orange-100 hover:border-orange-300 transition-all shadow-lg hover:shadow-xl group">
          <div className="w-16 h-16 bg-gradient-to-br from-orange-600 to-rose-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
            <MapPin className="w-8 h-8 text-white" aria-hidden="true" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Site Map</h3>
          <p className="text-gray-600 mb-4">Complete overview of our entire website structure</p>
          <a 
            href="#sitemap" 
            className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 font-semibold focus:outline-none focus:ring-2 focus:ring-orange-500 rounded-lg px-3 py-2"
          >
            View sitemap
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>

    {/* Modal Trigger Section */}
    <section className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Special Offer</h2>
      <p className="text-gray-600 mb-6">
        Subscribe to our newsletter and get 15% off your first order. Plus, stay updated with exclusive deals and new arrivals.
      </p>
      <button
        onClick={() => setModalOpen(true)}
        className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300"
      >
        Subscribe Now
      </button>
    </section>

    {/* ========================================
        WCAG 1.3.1 (Info and Relationships) - Level A
        Contact information with semantic elements
        ======================================== */}
    <section id="contact" className="bg-gradient-to-br from-gray-900 to-gray-800 text-white rounded-2xl shadow-2xl p-12">
      <h2 className="text-3xl font-bold mb-8">Get In Touch</h2>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="space-y-3">
          <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
            <Phone className="w-6 h-6" aria-hidden="true" />
          </div>
          <h3 className="text-xl font-semibold">Call Us</h3>
          <a 
            href="tel:+1234567890" 
            className="text-blue-300 hover:text-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded px-2 py-1 inline-block"
          >
            +1 (234) 567-890
          </a>
        </div>

        <div className="space-y-3">
          <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center">
            <Mail className="w-6 h-6" aria-hidden="true" />
          </div>
          <h3 className="text-xl font-semibold">Email Us</h3>
          <a 
            href="mailto:support@techstore.com" 
            className="text-blue-300 hover:text-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded px-2 py-1 inline-block"
          >
            support@techstore.com
          </a>
        </div>

        {/* ========================================
            WCAG 1.3.1 (Info and Relationships) - Level A
            Using semantic address element
            ======================================== */}
        <div className="space-y-3">
          <div className="w-12 h-12 bg-pink-600 rounded-xl flex items-center justify-center">
            <MapPin className="w-6 h-6" aria-hidden="true" />
          </div>
          <h3 className="text-xl font-semibold">Visit Us</h3>
          <address className="not-italic text-gray-300">
            123 Tech Street<br />
            San Francisco, CA 94102
          </address>
        </div>
      </div>
    </section>
  </main>

  {/* ========================================
      WCAG 2.1.2 (No Keyboard Trap) - Level A
      WCAG 4.1.2 (Name, Role, Value) - Level A
      Modal dialog with focus trap and proper ARIA
      ======================================== */}
  {modalOpen && (
    <div 
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={() => setModalOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onKeyDown={handleModalKeyDown}
    >
      <div 
        ref={modalContentRef}
        className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 space-y-6 animate-in zoom-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          {/* ========================================
              WCAG 2.4.6 (Headings and Labels) - Level AA
              Modal title as heading
              ======================================== */}
          <h2 id="modal-title" className="text-2xl font-bold text-gray-900">
            Subscribe to Newsletter
          </h2>
          <button
            ref={firstFocusableRef}
            onClick={() => setModalOpen(false)}
            aria-label="Close dialog"
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors focus:outline-none focus:ring-4 focus:ring-blue-300"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <p className="text-gray-600">
          Join our community and receive exclusive offers, early access to sales, and tech news delivered to your inbox.
        </p>

        {/* ========================================
            WCAG 3.3.2 (Labels or Instructions) - Level A
            Form inputs with proper labels
            WCAG 3.3.1 (Error Identification) - Level A
            Required attribute for validation
            ======================================== */}
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); announceStatus('Successfully subscribed!'); setModalOpen(false); }}>
          <div>
            <label htmlFor="modal-name" className="block text-sm font-medium text-gray-700 mb-2">
              Full Name
            </label>
            <input
              id="modal-name"
              type="text"
              required
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label htmlFor="modal-email" className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <input
              id="modal-email"
              type="email"
              required
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all"
              placeholder="john@example.com"
            />
          </div>

          {/* ========================================
              WCAG 1.3.1 (Info and Relationships) - Level A
              Checkbox with associated label
              ======================================== */}
          <div className="flex items-start gap-3">
            <input
              id="modal-terms"
              type="checkbox"
              required
              className="mt-1 w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-4 focus:ring-blue-300"
            />
            <label htmlFor="modal-terms" className="text-sm text-gray-600">
              I agree to receive marketing emails and accept the terms and conditions
            </label>
          </div>

          {/* ========================================
              WCAG 2.4.3 (Focus Order) - Level A
              Buttons in logical order
              ======================================== */}
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-300"
            >
              Subscribe
            </button>
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all focus:outline-none focus:ring-4 focus:ring-gray-300"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )}

  {/* ========================================
      WCAG 1.3.1 (Info and Relationships) - Level A
      WCAG 4.1.2 (Name, Role, Value) - Level A
      Semantic footer with navigation landmarks
      ======================================== */}
  <footer className="bg-gray-900 text-white mt-16 py-12">
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-bold text-lg mb-4">TechStore Pro</h3>
          <p className="text-gray-400 text-sm">
            Your trusted source for premium electronics and tech accessories since 2020.
          </p>
        </div>

        {/* ========================================
            WCAG 2.4.5 (Multiple Ways) - Level AA
            Footer navigation as additional way to navigate
            ======================================== */}
        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <nav aria-label="Footer navigation" className="space-y-2">
            <a href="#about" className="block text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-400 rounded px-2 py-1">
              About Us
            </a>
            <a href="#shipping" className="block text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-400 rounded px-2 py-1">
              Shipping Info
            </a>
            <a href="#returns" className="block text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-400 rounded px-2 py-1">
              Returns
            </a>
          </nav>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Support</h4>
          <nav aria-label="Support links" className="space-y-2">
            <a href="#faq" className="block text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-400 rounded px-2 py-1">
              FAQ
            </a>
            <a href="#contact" className="block text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-400 rounded px-2 py-1">
              Contact Us
            </a>
            <a href="#warranty" className="block text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-400 rounded px-2 py-1">
              Warranty
            </a>
          </nav>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Legal</h4>
          <nav aria-label="Legal links" className="space-y-2">
            <a href="#privacy" className="block text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-400 rounded px-2 py-1">
              Privacy Policy
            </a>
            <a href="#terms" className="block text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-400 rounded px-2 py-1">
              Terms of Service
            </a>
            <a href="#accessibility" className="block text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-400 rounded px-2 py-1">
              Accessibility
            </a>
          </nav>
        </div>
      </div>

      <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400 text-sm">
        <p>&copy; 2024 TechStore Pro. All rights reserved. Built with accessibility in mind.</p>
      </div>
    </div>
  </footer>
</div>
  );
}