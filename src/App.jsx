import React, { useState, useEffect, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import { ShoppingBag, Menu, X, Instagram, Facebook, Linkedin, ArrowRight, Trash2, Plus, Minus, Mail, Phone, MapPin, ShieldCheck, Building2, Stethoscope, FileText, Award, Search, ChevronRight, Check, ChevronDown, Sparkles, Truck, Globe, ArrowLeft, Grid, List, ArrowUpDown, Thermometer, Clock, User, SlidersHorizontal, Printer, Download ,Quote, Package, MessageCircle } from 'lucide-react';
import Footer from './components/Footer';
import Ticker from './components/Ticker';
import ProductCard from './components/ProductCard';
import PRODUCTS_RAW from './data/products';
import BLOG_POSTS from './data/blogs';
import CATEGORIES_RAW from './data/categories';
import FAQS from './data/faqs';
import BRANDS_LIST from './data/brands';

/* --- RESTRICTED CATALOG VIEW: ONLY CREAMS & SOAPS --- */
const ALLOWED_CATEGORIES = ['Cream', 'Soap'];

const PRODUCTS = PRODUCTS_RAW.filter(p => ALLOWED_CATEGORIES.includes(p.category));
const CATEGORIES = CATEGORIES_RAW.filter(cat => ALLOWED_CATEGORIES.includes(cat.id));
const CATEGORY_LIST = [
  { id: 'Cream', label: 'Cream', image: '/image/cream.jpeg' },
  { id: 'Soap', label: 'Soap', image: '/image/soap.jpeg' },
];

/* --- EMAILJS CONFIGURATION (SHAA TRADING) --- */
const EMAILJS_SERVICE_ID = "service_h64g36k";
const EMAILJS_TEMPLATE_ID = "template_5gaadeg";
const EMAILJS_PUBLIC_KEY = "4025kcdA_kwN4-yDH";

/* --- API CONFIGURATION --- */
const BASE_URL = import.meta.env.VITE_API_BASE_URL || (import.meta.env.MODE === 'development' ? 'http://localhost:5000' : 'https://api.shaatrading.in');
const API_BASE_URL = BASE_URL;

/* --- RAZORPAY CONFIGURATION --- */
const RAZORPAY_KEY_ID = import.meta.env.VITE_RAZORPAY_KEY_ID || '';
if (!RAZORPAY_KEY_ID && import.meta.env.MODE === 'development') {
  console.warn('VITE_RAZORPAY_KEY_ID not set. Add it to your .env file to test payments.');
}

/* --- Data & Constants --- */
// Filter best sellers to only include items belonging to Cream or Soap
const BEST_SELLER_IDS = [24, 25, 27, 28, 29]; 

const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  if (!message) return null;

  const bgColors = {
    success: 'bg-black text-white',
    error: 'bg-red-500 text-white',
    info: 'bg-gray-800 text-white'
  };

  return (
    <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[70] px-6 py-3 rounded-full shadow-xl flex items-center gap-3 transition-all duration-300 animate-slide-up ${bgColors[type] || bgColors.info}`}>
      {type === 'success' && <Check size={16} />}
      <span className="text-sm font-medium">{message}</span>
    </div>
  );
};

const Button = ({ children, variant = "primary", className = "", onClick, ...props }) => {
  const baseStyles = "inline-flex items-center justify-center px-8 py-3 transition-all duration-300 font-medium tracking-wide text-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed rounded-md";
  const variants = {
    primary: "bg-black text-white hover:bg-gray-800 active:scale-95 shadow-sm hover:shadow-lg",
    secondary: "bg-gray-800 text-white hover:bg-gray-700 active:scale-95 shadow-sm hover:shadow-md",
    outline: "bg-transparent border border-white text-white hover:bg-white hover:text-black active:scale-95",
    ghost: "text-black hover:bg-gray-100"
  };
  return <button className={`${baseStyles} ${variants[variant]} ${className}`} onClick={onClick} {...props}>{children}</button>;
};

const SectionHeader = ({ title, subtitle, center = true }) => (
  <div className={`mb-8 md:mb-12 ${center ? 'text-center' : ''}`}>
    <h2 className="font-serif text-3xl md:text-4xl text-black mb-3">{title}</h2>
    {subtitle && <p className="text-gray-600 font-light max-w-2xl mx-auto px-4">{subtitle}</p>}
    <div className={`h-0.5 w-20 bg-gray-800 mt-6 ${center ? 'mx-auto' : ''}`}></div>
  </div>
);

const Navigation = ({ 
  currentPage, 
  setCurrentPage, 
  cartCount, 
  toggleCart, 
  mobileMenuOpen, 
  setMobileMenuOpen, 
  setShopFilter,
  setBrandFilter,
  searchQuery,
  searchQueryState,
  user,          
  handleLogout  
}) => {
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [userDropdownOpen, setUserDropdownOpen] = useState(false);

    const handleSearchChange = (e) => {
        setSearchQuery(e.target.value);
        if (e.target.value.length > 0 && currentPage !== 'shop') {
            setCurrentPage('shop');
        }
    };

    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [mobileMenuOpen]);

    return (
        <>
            <div className="bg-[#e67e22] text-white py-2 text-[10px] md:text-[11px] font-bold tracking-wider">
                <div className="max-w-7xl mx-auto relative flex flex-col items-center justify-center gap-2 px-4 md:px-6">
                  <span className="text-center">PAN INDIA SHIPPING AVAILABLE ON ALL SKINCARE ESSENTIALS!</span>
                  <button
                  onClick={() => {
                    const msg = `Hi, I came here from your website and would like to inquire about skincare formulations.`;
                    window.open(`https://wa.me/919916726373?text=${encodeURIComponent(msg)}`, '_blank');
                  }}
                  className="inline-flex items-center justify-center rounded-full bg-white/10 px-3 py-1 text-[10px] uppercase tracking-widest text-white border border-white/30 hover:bg-white/20 transition md:absolute md:right-6 md:top-1/2 md:-translate-y-1/2 whitespace-nowrap"
                >
                    SUPPORT: +91 99167 26373
                </button>
                </div>
            </div>
            <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
             <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center justify-between gap-8">
                <div className="flex items-center gap-4 shrink-0">
                    <button className="lg:hidden p-2 text-black hover:bg-gray-100 rounded-full" onClick={() => setMobileMenuOpen(true)} aria-label="Open menu">
                        <Menu size={24} />
                    </button>
                    <div className="cursor-pointer" onClick={() => { setShopFilter('All'); setBrandFilter('All Brands'); setCurrentPage('home'); }}>
                      <div className="leading-none">
                        <span className="text-2xl md:text-3xl font-sans font-black uppercase tracking-tighter text-black select-none block" style={{ fontStyle: 'normal', fontWeight: 950 }}>
                          SHAA TRADING®
                        </span>
                        <span className="block text-[10px] md:text-[11px] uppercase tracking-widest text-gray-500 mt-0.5">
                          skin <span className="align-middle mx-1">·</span> beauty <span className="align-middle mx-1">·</span> skincare
                        </span>
                      </div>
                    </div>
                </div>

                <div className="hidden lg:flex flex-1 max-w-xl relative mx-4">
                    <div className="relative w-full flex items-center bg-gray-50 border border-gray-300 rounded-md px-4 py-2.5 transition-all focus-within:border-black focus-within:bg-white">
                        <input 
                            id="nav-search-desktop"
                            type="text" 
                            placeholder="SEARCH CREAMS & SOAPS" 
                            value={searchQuery}
                            onChange={handleSearchChange}
                            className="bg-transparent border-none outline-none text-xs font-bold tracking-wider text-black w-full placeholder-gray-400 uppercase"
                        />
                        <button className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-black transition-colors ml-2">
                            SEARCH
                        </button>
                    </div>
                </div>

                <div className="flex items-center gap-3 md:gap-5 shrink-0">
                    <button className="lg:hidden p-2 text-black" onClick={() => setIsSearchOpen(!isSearchOpen)}>
                        <Search size={22} />
                    </button>

                    <div 
                        className="relative hidden md:block"
                        onMouseEnter={() => setUserDropdownOpen(true)}
                        onMouseLeave={() => setUserDropdownOpen(false)}
                    >
                        <button className="p-2 text-black hover:bg-gray-50 rounded-sm transition-colors">
                            <User size={24} strokeWidth={1.5} />
                        </button>
                        <div className={`absolute top-full right-0 w-52 bg-white shadow-2xl border-2 border-black p-2 mt-1 transition-all duration-200 origin-top-right ${userDropdownOpen ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'}`}>
                            {user ? (
                                <>
                                    <div className="px-3 py-2 border-b border-gray-100 mb-1">
                                        <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">Signed in as</p>
                                        <p className="text-xs font-black uppercase tracking-tight truncate text-black">{user.name}</p>
                                    </div>
                                    <button onClick={() => { setCurrentPage('orders'); setUserDropdownOpen(false); }} className="w-full text-left px-3 py-2 text-xs font-bold uppercase tracking-wider text-gray-700 hover:bg-gray-100 rounded flex items-center gap-2"><ShoppingBag size={14}/> My Orders</button>
                                    <button onClick={() => { setCurrentPage('track'); setUserDropdownOpen(false); }} className="w-full text-left px-3 py-2 text-xs font-bold uppercase tracking-wider text-gray-700 hover:bg-gray-100 rounded flex items-center gap-2"><Truck size={14}/> Track Order</button>
                                    {user.isAdmin && (
                                        <button onClick={() => { setCurrentPage('admin'); setUserDropdownOpen(false); }} className="w-full text-left px-3 py-2 text-xs font-bold uppercase tracking-wider text-gray-700 hover:bg-gray-100 rounded flex items-center gap-2"><ShieldCheck size={14}/> Admin Panel</button>
                                    )}
                                    <button onClick={() => { handleLogout(); setUserDropdownOpen(false); }} className="w-full text-left px-3 py-2 text-xs font-bold uppercase tracking-wider text-red-600 hover:bg-red-50 rounded mt-1 flex items-center gap-2"><ArrowRight size={14}/> Logout</button>
                                </>
                            ) : (
                                <>
                                    <button onClick={() => { setCurrentPage('login'); setUserDropdownOpen(false); }} className="w-full text-left px-3 py-2 text-xs font-bold uppercase tracking-wider text-gray-700 hover:bg-gray-100 rounded">Login</button>
                                    <button onClick={() => { setCurrentPage('signup'); setUserDropdownOpen(false); }} className="w-full text-left px-3 py-2 text-xs font-bold uppercase tracking-wider text-gray-700 hover:bg-gray-100 rounded">Register</button>
                                    <div className="h-px bg-gray-100 my-1"></div>
                                    <button onClick={() => { setCurrentPage('track'); setUserDropdownOpen(false); }} className="w-full text-left px-3 py-2 text-xs font-bold uppercase tracking-wider text-gray-700 hover:bg-gray-100 rounded flex items-center gap-2"><Truck size={14}/> Track Order</button>
                                </>
                            )}
                        </div>
                    </div>

                    <button className="relative p-2 text-black hover:bg-gray-50 rounded-sm transition-colors" onClick={toggleCart}>
                        <ShoppingBag size={24} strokeWidth={1.5} />
                        {cartCount > 0 && (
                            <span className="absolute -top-0.5 -right-0.5 bg-red-600 text-white text-[9px] font-black w-5 h-5 flex items-center justify-center rounded-full shadow-sm">
                                {cartCount}
                            </span>
                        )}
                    </button>
                </div>
             </div>

             {isSearchOpen && (
                 <div className="lg:hidden px-4 pb-4 animate-fade-in">
                     <div className="flex items-center bg-gray-50 border border-gray-300 rounded-md px-3 py-2">
                         <input 
                             type="text" 
                             placeholder="SEARCH CREAMS & SOAPS..." 
                             value={searchQuery}
                             onChange={handleSearchChange}
                             className="bg-transparent border-none outline-none text-xs font-bold w-full uppercase"
                         />
                         {searchQuery && <button onClick={() => setSearchQuery('')}><X size={16} className="text-gray-400"/></button>}
                     </div>
                 </div>
             )}

             <div className="bg-[#f3f4f6] border-t border-b border-black hidden lg:block">
                  <div className="max-w-7xl mx-auto px-4 md:px-6 h-12 flex items-center justify-center gap-8">
                     <button 
                         onClick={() => { setShopFilter('Cream'); setCurrentPage('category', 'Cream'); }}
                         className="text-[11px] font-black uppercase tracking-widest transition-colors h-full px-2 border-b-2 flex items-center border-transparent text-gray-700 hover:text-black"
                     >
                         WHITENING CREAMS
                     </button>
                     <button 
                         onClick={() => { setShopFilter('Soap'); setCurrentPage('category', 'Soap'); }}
                         className="text-[11px] font-black uppercase tracking-widest transition-colors h-full px-2 border-b-2 flex items-center border-transparent text-gray-700 hover:text-black"
                     >
                         WHITENING SOAP
                     </button>
                     <button 
                         onClick={() => { setShopFilter('All'); setBrandFilter('All Brands'); setCurrentPage('blog'); }} 
                         className={`text-[11px] font-black uppercase tracking-widest transition-colors h-full px-2 border-b-2 flex items-center ${
                             currentPage === 'blog' ? 'border-black text-black' : 'border-transparent text-gray-700 hover:text-black'
                         }`}
                     >
                         BLOG
                     </button>
                     <button 
                         onClick={() => { setShopFilter('All'); setBrandFilter('All Brands'); setCurrentPage('contact'); }} 
                         className={`text-[11px] font-black uppercase tracking-widest transition-colors h-full px-2 border-b-2 flex items-center ${
                             currentPage === 'contact' ? 'border-black text-black' : 'border-transparent text-gray-700 hover:text-black'
                         }`}
                     >
                         CONTACT
                     </button>
                 </div>
             </div>
            </header>
            
            <div className={`fixed inset-0 z-[60] flex ${mobileMenuOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
              <div className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${mobileMenuOpen ? 'opacity-100' : 'opacity-0'}`} onClick={() => setMobileMenuOpen(false)} />
              <div className={`relative bg-white w-[85%] max-w-xs h-full shadow-2xl transform transition-transform duration-300 ease-in-out ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex flex-col h-full border-r border-gray-100">
                  <div className="p-6 flex justify-between items-center border-b border-gray-100">
                    <span className="text-xl font-black uppercase tracking-tighter text-black">Menu</span>
                    <button onClick={() => setMobileMenuOpen(false)} className="text-black p-2 hover:bg-gray-50 rounded-full">
                      <X size={20} />
                    </button>
                  </div>
                  <nav className="flex-1 py-8">
                    {[
                      { name: 'Home', page: 'home' },
                      { name: 'Shop Products', page: 'shop' },
                      { name: 'About & Reviews', page: 'about' },
                      { name: 'Contact', page: 'contact' },
                      { name: 'Verify Authenticity', page: 'shipping' },
                      { name: 'Store Policies', page: 'terms' }
                    ].map((link) => (
                      <button 
                        key={link.name}
                        onClick={() => { 
                          setShopFilter('All'); 
                          setBrandFilter('All Brands'); 
                          setCurrentPage(link.page); 
                          setMobileMenuOpen(false); 
                        }}
                        className="w-full px-8 py-5 text-left text-sm font-bold uppercase tracking-[0.2em] text-gray-900 border-b border-gray-50 hover:bg-gray-50 transition-colors flex justify-between items-center group"
                      >
                        {link.name}
                        <ChevronRight size={16} className="text-gray-300 group-hover:text-black transition-transform group-hover:translate-x-1" />
                      </button>
                    ))}
                  </nav>
                  <div className="p-8 border-t border-gray-100 bg-gray-50">
                    <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-2">Shaa Trading</p>
                    <p className="text-[10px] text-gray-600 leading-relaxed">
                      Skincare & Topical Beauty Essentials. 
                    </p>
                  </div>
                </div>
              </div>
            </div>
        </>
    );
};

const PaymentSuccessView = ({ navigateTo, showToast, transactionId }) => {
    const [status, setStatus] = useState('processing');
    const [progress, setProgress] = useState(0);
    const [orderDetails, setOrderDetails] = useState(null);

    useEffect(() => {
      if (status !== 'processing') return;
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 95) return prev;
          return prev + 2;
        });
      }, 800);
      return () => clearInterval(interval);
    }, [status]);

    useEffect(() => {
      if (status !== 'processing') {
        setProgress(100);
      }
    }, [status]);

    useEffect(() => {
      const processOrder = async () => {
        const storedCart = JSON.parse(localStorage.getItem('temp_cart') || '[]');
        const storedUser = JSON.parse(localStorage.getItem('temp_user') || '{}');
        const queryParams = new URLSearchParams(window.location.search);
        const txnId = transactionId || queryParams.get('tid') || 'DEMO-' + Date.now();
  
        if (storedCart.length === 0) return;

        const totalAmount = storedCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const advancePaid = Number(storedUser.advancePaid) || 0;
        const balanceDue = Number(storedUser.balanceDue) || Math.max(0, totalAmount - advancePaid);
        
        setOrderDetails({
            cart: storedCart,
            user: storedUser,
            total: totalAmount,
            advancePaid,
            balanceDue,
            id: txnId,
            date: new Date().toLocaleDateString()
        });
  
        const orderItemsHTML = storedCart.map(item => 
          `• ${item.name} (Brand: ${item.brand}) - Qty: ${item.quantity} | Price: ₹${item.price}`
        ).join('\n');
  
        const emailParams = {
          to_name: "Admin", 
          customer_name: storedUser.name,
          customer_email: storedUser.email || "Not Provided", 
          customer_phone: storedUser.phone,
          shipping_address: storedUser.address,
          order_items: orderItemsHTML,
          total_amount: totalAmount.toLocaleString(),
          advance_paid: advancePaid.toLocaleString(),
          balance_due: balanceDue.toLocaleString(),
          payment_status: advancePaid > 0 && balanceDue > 0 ? "Partial (COD Pending)" : "Full Paid",
          payment_id: txnId,
          order_id: txnId
        };
  
        try {
          if (!window.emailjs) {
              const script = document.createElement('script');
              script.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js';
              script.async = true;
              document.body.appendChild(script);
              await new Promise(resolve => script.onload = resolve);
          }
          await window.emailjs.send(
            EMAILJS_SERVICE_ID, 
            EMAILJS_TEMPLATE_ID, 
            emailParams, 
            EMAILJS_PUBLIC_KEY
          );
          localStorage.removeItem('temp_cart');
          localStorage.removeItem('temp_user');
          setStatus('sent');
          showToast("Order confirmed and email sent!", "success");
        } catch (error) {
          setStatus('error'); 
          showToast("Payment successful but email failed.", "error");
        }
      };
      processOrder();
    }, [transactionId, showToast]);
  
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 md:p-8">
        {status === 'processing' && (
          <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white/95 backdrop-blur-sm p-6 text-center">
            <div className="w-16 h-16 border-4 border-gray-100 border-t-black rounded-full animate-spin mb-8"></div>
            <h2 className="font-serif text-2xl mb-2">Processing Your Order</h2>
            <p className="text-gray-500 text-sm max-w-sm mb-8">Please stay on this page. We are securely syncing your order.</p>
            <div className="w-full max-w-xs h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-black transition-all duration-500 ease-linear" style={{ width: `${progress}%` }}></div>
            </div>
            <p className="text-[10px] font-bold uppercase tracking-widest mt-4 text-gray-400">
              {progress < 30 ? "Verifying Payment..." : progress < 70 ? "Generating Invoice..." : "Finalizing Dispatch..."}
            </p>
          </div>
        )}
        {status === 'sent' && orderDetails && (
          <div className="animate-fade-in bg-white w-full max-w-2xl shadow-xl rounded-2xl overflow-hidden border border-gray-100">
            <div className="bg-green-50 p-8 text-center border-b border-green-100">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                    <Check size={32} strokeWidth={3} />
                </div>
                <h2 className="text-3xl font-serif text-gray-900 mb-2">Thank you for your order!</h2>
                <p className="text-gray-500">Your order has been confirmed and is being processed.</p>
                <div className="mt-4 inline-block bg-white px-4 py-2 rounded-lg border border-green-200 text-sm font-medium text-green-800">
                    Order #{orderDetails.id.slice(-8).toUpperCase()}
                </div>
            </div>
          </div>
        )}
      </div>
    );
};

const CartView = ({ cart, updateQuantity, removeFromCart, checkout, navigateTo }) => {
    const [formData, setFormData] = useState({ name: '', phone: '', email: '', address: '' });
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const total = subtotal;

    const getAdvanceOptions = (amount) => {
        if (amount > 15000) {
            return { requiredAdvance: 5000, extraOptions: [{ label: 'Pay ₹5,000 Now (Rest COD)', value: 5000 }] };
        }
        if (amount > 10000) return { requiredAdvance: 2000, extraOptions: [] };
        if (amount > 5000) return { requiredAdvance: 1000, extraOptions: [] };
        return { requiredAdvance: 300, extraOptions: [] };
    };

    const { requiredAdvance, extraOptions } = getAdvanceOptions(total);
    const [paymentMode, setPaymentMode] = useState('prepaid');
    const [selectedAdvance, setSelectedAdvance] = useState(requiredAdvance);

    const advanceAmount = paymentMode === 'prepaid' ? total : selectedAdvance;
    const isFormValid = formData.name && formData.phone && formData.address && formData.email;
    const handleInputChange = (e) => setFormData({...formData, [e.target.name]: e.target.value});

    if (cart.length === 0) {
        return (
            <div className="animate-fade-in min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
                <h2 className="font-serif text-3xl text-gray-900 mb-2">Your cart is empty</h2>
                <button onClick={() => navigateTo('shop')} className="bg-black text-white px-10 py-4 text-xs font-bold uppercase tracking-[0.2em] mt-4">Start Shopping</button>
            </div>
        );
    }

    return (
        <div className="animate-fade-in bg-[#fbfbfb] min-h-screen pb-24">
            <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">
                <div className="flex flex-col lg:flex-row gap-12">
                    <div className="flex-1 space-y-6">
                        {cart.map(item => (
                            <div key={item.id} className="bg-white border border-gray-100 p-4 md:p-6 rounded-sm flex items-center justify-between">
                                <div className="flex gap-4 items-center">
                                    <img src={item.image} alt={item.name} className="w-16 h-16 object-contain" />
                                    <div>
                                        <h3 className="font-medium text-gray-900">{item.name}</h3>
                                        <p className="text-sm font-bold">₹{item.price.toLocaleString()}</p>
                                    </div>
                                </div>
                                <button onClick={() => removeFromCart(item.id)} className="text-red-400"><Trash2 size={16} /></button>
                            </div>
                        ))}
                    </div>
                    <div className="lg:w-[400px] bg-white border border-gray-100 p-8">
                        <h2 className="font-serif text-2xl mb-6">Summary</h2>
                        <div className="space-y-4 mb-6">
                            <input name="name" placeholder="Full Name" value={formData.name} onChange={handleInputChange} className="w-full p-3 bg-gray-50 border text-sm" />
                            <input name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleInputChange} className="w-full p-3 bg-gray-50 border text-sm" />
                            <input name="email" type="email" placeholder="Email Address" value={formData.email} onChange={handleInputChange} className="w-full p-3 bg-gray-50 border text-sm" />
                            <textarea name="address" placeholder="Delivery Address" value={formData.address} onChange={handleInputChange} rows="3" className="w-full p-3 bg-gray-50 border text-sm" />
                        </div>
                        <Button className="w-full" onClick={() => checkout({ customerDetails: formData, paymentMode, amountToPay: advanceAmount, totalAmount: total, balanceDue: paymentMode === 'cod' ? Math.max(0, total - advanceAmount) : 0 })} disabled={!isFormValid}>
                            Proceed to Pay
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const HomeView = ({ navigateTo, addToCart, setShopFilter }) => {
  const BEST_SELLERS = PRODUCTS.filter(p => BEST_SELLER_IDS.includes(p.id));
  const NEW_LAUNCHES = [...PRODUCTS].reverse().slice(0, 8);

  return (
    <div className="animate-fade-in bg-white w-full">
      <section className="py-6 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="text-[10px] font-black uppercase tracking-[0.3em] mb-4 text-center text-black">Shop Skincare & Soaps</h2>
           <div className="flex gap-4 justify-center">
             {CATEGORY_LIST.map((cat) => (
              <button 
               key={cat.id} 
               onClick={() => navigateTo('category', cat.id)} 
               className="flex flex-col items-center group w-24 p-3 border border-gray-100 rounded-lg hover:border-black transition"
              >
                <img src={cat.image} alt={cat.label} className="w-12 h-12 object-contain mb-2" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-black">{cat.label}</span>
              </button>
             ))}
           </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <SectionHeader title="Best Selling Creams & Soaps" subtitle="Top rated skincare essentials formulated for radiant skin." />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {BEST_SELLERS.map((product) => (
              <ProductCard key={product.id} product={product} navigateTo={navigateTo} addToCart={addToCart} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <SectionHeader title="New Arrivals" subtitle="Latest skincare additions." />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {NEW_LAUNCHES.map(product => (
                <ProductCard key={product.id} product={product} navigateTo={navigateTo} addToCart={addToCart} />
              ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const ShopView = ({ navigateTo, addToCart, filter, setFilter, searchQuery, setSearchQuery }) => {
    const filteredProducts = useMemo(() => {
      return PRODUCTS.filter(p => {
        const matchesCategory = filter === 'All' || p.category === filter;
        const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
      });
    }, [filter, searchQuery]);

    return (
      <div className="animate-fade-in bg-white min-h-screen pb-24">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">
            <h1 className="font-serif text-4xl mb-8">Skincare Catalog</h1>
            <div className="flex gap-4 mb-8">
                <button onClick={() => setFilter('All')} className={`px-6 py-2 text-xs font-bold uppercase rounded-full ${filter === 'All' ? 'bg-black text-white' : 'bg-gray-100 text-black'}`}>All</button>
                <button onClick={() => setFilter('Cream')} className={`px-6 py-2 text-xs font-bold uppercase rounded-full ${filter === 'Cream' ? 'bg-black text-white' : 'bg-gray-100 text-black'}`}>Creams</button>
                <button onClick={() => setFilter('Soap')} className={`px-6 py-2 text-xs font-bold uppercase rounded-full ${filter === 'Soap' ? 'bg-black text-white' : 'bg-gray-100 text-black'}`}>Soaps</button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {filteredProducts.map(product => (
                    <ProductCard key={product.id} product={product} navigateTo={navigateTo} addToCart={addToCart} />
                ))}
            </div>
        </div>
      </div>
    );
};

const CategoryView = ({ category, navigateTo, addToCart, setShopFilter }) => {
  useEffect(() => { if (category) setShopFilter(category); }, [category, setShopFilter]);
  const filteredProducts = PRODUCTS.filter(p => p.category === category);

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-24">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">
        <h1 className="font-serif text-4xl mb-8">{category}s</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} navigateTo={navigateTo} addToCart={addToCart} />
          ))}
        </div>
      </div>
    </div>
  );
};

const ProductView = ({ product, addToCart, navigateTo }) => {
  const [qty, setQty] = useState(1);
  return (
    <div className="animate-fade-in bg-white min-h-screen pb-24 px-4 py-12">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        <img src={product.image} alt={product.name} className="w-full object-contain" />
        <div>
          <h1 className="font-serif text-3xl mb-4">{product.name}</h1>
          <p className="text-2xl font-bold mb-6">₹{product.price.toLocaleString()}</p>
          <div className="prose mb-6" dangerouslySetInnerHTML={{ __html: product.details }} />
          <Button onClick={() => addToCart(product, qty)}>Add to Cart</Button>
        </div>
      </div>
    </div>
  );
};

const BlogView = ({ navigateTo }) => (
  <div className="p-12 text-center">
    <h1 className="font-serif text-4xl mb-4">Skincare Journal</h1>
    <p className="text-gray-500">Explore skincare tips and guides.</p>
  </div>
);

const BlogPostView = ({ post, navigateTo }) => <div className="p-12">Post view</div>;
const PrivacyPolicyView = () => <div className="p-12 max-w-3xl mx-auto"><h1 className="text-3xl font-serif mb-4">Privacy Policy</h1><p>We value your privacy and secure all user information.</p></div>;
const TermsOfServiceView = () => <div className="p-12 max-w-3xl mx-auto"><h1 className="text-3xl font-serif mb-4">Store Policies</h1><p>Transparent policies for a premium skincare experience.</p></div>;
const ShippingPolicyView = () => <div className="p-12 max-w-3xl mx-auto"><h1 className="text-3xl font-serif mb-4">Verify Authenticity</h1><p>Genuine skincare formulations from authorized labs.</p></div>;
const AboutView = () => <div className="p-12 max-w-3xl mx-auto"><h1 className="text-3xl font-serif mb-4">About Us</h1><p>Delivering premium skincare formulations since 2012.</p></div>;
const ContactView = ({ showToast }) => <div className="p-12 max-w-3xl mx-auto"><h1 className="text-3xl font-serif mb-4">Contact Us</h1><p>Reach out to us via WhatsApp at +91 99167 26373.</p></div>;

const LoginView = ({ navigateTo, setAuthToken, setUser, showToast }) => <div className="p-12 text-center">Login View</div>;
const SignupView = ({ navigateTo, showToast }) => <div className="p-12 text-center">Signup View</div>;
const TrackOrderView = ({ navigateTo, showToast }) => <div className="p-12 text-center">Track Order View</div>;
const OrderHistoryView = ({ token, user, showToast, navigateTo }) => <div className="p-12 text-center">Order History View</div>;
const AdminView = ({ token, user, showToast, navigateTo, handleLogout }) => <div className="p-12 text-center">Admin View</div>;

const slugify = (str) => str ? String(str).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') : '';
const getProductSlug = (p) => p ? `${slugify(p.name)}-${p.id}` : '';
const getPostSlug = (p) => p ? `${slugify(p.title)}-${p.id}` : '';
const getCategorySlug = (c) => slugify(c);

const buildPathForPage = (page, opts = {}) => {
  switch (page) {
    case 'home': return '/';
    case 'shop': return '/shop';
    case 'cart': return '/cart';
    case 'about': return '/about';
    case 'contact': return '/contact';
    case 'blog': return '/blog';
    case 'product': return opts.product ? `/product/${getProductSlug(opts.product)}` : '/shop';
    case 'category': return opts.category ? `/category/${getCategorySlug(opts.category)}` : '/shop';
    case 'terms': return '/terms';
    case 'privacy': return '/privacy';
    case 'shipping': return '/shipping';
    case 'success': return '/order-success';
    default: return '/';
  }
};

const getRouteFromLocation = () => {
  if (typeof window === 'undefined') return { page: 'home', product: null, post: null, path: '/' };
  const { pathname } = window.location;
  const cleanPath = pathname.replace(/\/+$|^$/g, '') || '/';
  const segments = cleanPath.split('/').filter(Boolean);
  if (segments.length === 0) return { page: 'home', product: null, post: null, path: '/' };
  const [first] = segments;
  if (first === 'shop') return { page: 'shop', path: '/shop' };
  if (first === 'about') return { page: 'about', path: '/about' };
  if (first === 'contact') return { page: 'contact', path: '/contact' };
  return { page: 'home', path: '/' };
};

const getSeoConfig = (currentPage) => ({
  title: 'Shaa Trading | Skincare Creams & Soaps',
  description: 'Premium skincare creams and soaps supplied by Shaa Trading.',
  canonical: 'https://shaatrading.in/'
});

export default function ShaaTradingApp() {
  const [currentPage, setCurrentPage] = useState('home');
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [toast, setToast] = useState(null);
  const [transactionId, setTransactionId] = useState(null);

  const [shopFilter, setShopFilter] = useState('All');
  const [brandFilter, setBrandFilter] = useState('All Brands');
  const [searchQuery, setSearchQuery] = useState('');

  const [authToken, setAuthToken] = useState(() => localStorage.getItem('shaa_token') || '');
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem('shaa_user');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const handleLogout = () => {
    setAuthToken('');
    setUser(null);
    localStorage.removeItem('shaa_token');
    localStorage.removeItem('shaa_user');
    showToast('Logged out successfully', 'success');
    setCurrentPage('home');
  };

  useEffect(() => {
    const initialRoute = getRouteFromLocation();
    setCurrentPage(initialRoute.page);
  }, []);

  const showToast = (message, type = 'success') => setToast({ message, type });

  const navigateTo = (page, item = null) => {
    if (page === 'product' && item) setSelectedProduct(item);
    if (page === 'category' && item) { setSelectedCategory(item); setShopFilter(item); }
    setCurrentPage(page);
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const addToCart = (product, quantity = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item);
      }
      return [...prev, { ...product, quantity }];
    });
    navigateTo('cart');
    showToast(`Added ${product.name} to cart`, 'success');
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(item => item.id !== id));
  const updateQuantity = (id, delta) => setCart(prev => prev.map(item => item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item));

  const handlePayment = async (checkoutPayload) => {
    showToast("Processing Order...", "success");
    setTimeout(() => {
        setCart([]);
        navigateTo('success');
    }, 1500);
  };

  const { title, description, canonical } = getSeoConfig(currentPage);
  
  return (
    <div className="font-sans text-gray-900 bg-[#fbfbfb] min-h-screen flex flex-col selection:bg-gray-800 selection:text-white">
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonical} />
      </Helmet>
      
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      {currentPage === 'success' ? (
        <PaymentSuccessView navigateTo={navigateTo} showToast={showToast} transactionId={transactionId} />
      ) : (
        <>
          <Navigation 
            currentPage={currentPage} 
            setCurrentPage={navigateTo}
            cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
            toggleCart={() => navigateTo('cart')}
            mobileMenuOpen={mobileMenuOpen}
            setMobileMenuOpen={setMobileMenuOpen}
            setShopFilter={setShopFilter}
            setBrandFilter={setBrandFilter}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            user={user}
            handleLogout={handleLogout}
          />

         <main className="flex-grow pb-20 md:pb-0">
            {currentPage === 'home' && <HomeView navigateTo={navigateTo} addToCart={addToCart} setShopFilter={setShopFilter} />}
            {currentPage === 'shop' && <ShopView navigateTo={navigateTo} addToCart={addToCart} filter={shopFilter} setFilter={setShopFilter} searchQuery={searchQuery} setSearchQuery={setSearchQuery} />}
            {currentPage === 'category' && selectedCategory && <CategoryView category={selectedCategory} navigateTo={navigateTo} addToCart={addToCart} setShopFilter={setShopFilter} />}
            {currentPage === 'product' && selectedProduct && <ProductView product={selectedProduct} addToCart={addToCart} navigateTo={navigateTo} />}
            {currentPage === 'cart' && <CartView cart={cart} updateQuantity={updateQuantity} removeFromCart={removeFromCart} checkout={handlePayment} navigateTo={navigateTo} />}
            {currentPage === 'blog' && <BlogView navigateTo={navigateTo} />}
            {currentPage === 'blog-post' && selectedPost && <BlogPostView post={selectedPost} navigateTo={navigateTo} />}
            {currentPage === 'about' && <AboutView />}
            {currentPage === 'contact' && <ContactView showToast={showToast} />}
            {currentPage === 'privacy' && <PrivacyPolicyView />}
            {currentPage === 'terms' && <TermsOfServiceView />}
            {currentPage === 'shipping' && <ShippingPolicyView />}
         </main>

         <Footer setCurrentPage={navigateTo} showToast={showToast} />

         <div className="fixed bottom-0 left-0 w-full z-50 flex md:hidden">
            <a href="tel:+919916726373" className="flex-1 flex items-center justify-center gap-2 py-4 bg-red-500 text-white font-bold uppercase tracking-widest text-[10px]">
              <Phone size={14} /> CALL NOW
            </a>
            <a href="https://wa.me/919916726373" target="_blank" rel="noreferrer" className="flex-1 flex items-center justify-center gap-2 py-4 bg-green-600 text-white font-bold uppercase tracking-widest text-[10px]">
              <MessageCircle size={14} /> WHATSAPP
            </a>
         </div>

         <div className="hidden md:flex fixed bottom-6 right-6 z-50 flex-col gap-3">
            <a href="tel:+919916726373" className="group flex items-center gap-3 rounded-full bg-red-500 text-white px-6 py-3 shadow-xl transition-all hover:bg-red-600 hover:scale-105">
              <Phone size={16} /><span className="text-[10px] font-bold uppercase tracking-[0.2em]">Call Now</span>
            </a>
            <a href="https://wa.me/919916726373" target="_blank" rel="noreferrer" className="group flex items-center gap-3 rounded-full bg-green-600 text-white px-6 py-3 shadow-xl transition-all hover:bg-green-700 hover:scale-105">
              <MessageCircle size={16} /><span className="text-[10px] font-bold uppercase tracking-[0.2em]">WhatsApp</span>
            </a>
         </div>
        </>
      )}
    </div>
  );
}