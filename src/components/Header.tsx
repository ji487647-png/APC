import React from 'react';
import {
  ChevronDown,
  Download,
  Heart,
  Home,
  Mail,
  Menu,
  Phone,
  Search,
  ShoppingCart,
  User,
} from 'lucide-react';
import { ActiveView, CategoryId, UserSession } from '../types';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: (e: React.FormEvent) => void;
  cartCount: number;
  cartTotal: number;
  wishlistCount: number;
  activeView: ActiveView;
  selectedCategory: CategoryId;
  user: UserSession | null;
  onNavigate: (view: ActiveView) => void;
  onSelectCategory: (category: CategoryId) => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenTrackOrder: () => void;
  onOpenAccount: () => void;
  onOpenAuth: () => void;
  onToggleMobileCategories: () => void;
  isAppInstalled?: boolean;
  onOpenInstallApp: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  cartCount,
  cartTotal,
  wishlistCount,
  activeView,
  selectedCategory,
  user,
  onNavigate,
  onSelectCategory,
  onOpenCart,
  onOpenWishlist,
  onOpenTrackOrder,
  onOpenAccount,
  onOpenAuth,
  onToggleMobileCategories,
  isAppInstalled = false,
  onOpenInstallApp,
}) => {
  const formatCurrency = (amount: number) =>
    `₹${amount.toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  return (
    <header className="w-full shadow-xs">
      {/* Top Utility Bar */}
      <div className="bg-[#083D96] text-white text-[12px]">
        <div className="max-w-[1260px] mx-auto px-3 sm:px-5 h-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <a
              href="tel:+919876543210"
              className="flex items-center gap-1.5 hover:text-blue-200 transition-colors whitespace-nowrap shrink-0"
            >
              <Phone className="w-3.5 h-3.5" />
              <span className="tabular-nums">+91 98765 43210</span>
            </a>
            <span className="text-blue-300/60 hidden sm:inline" aria-hidden="true">
              |
            </span>
            <a
              href="mailto:support@dhagabazar.com"
              className="hidden sm:flex items-center gap-1.5 hover:text-blue-200 transition-colors whitespace-nowrap shrink-0"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>support@dhagabazar.com</span>
            </a>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
            <button
              type="button"
              onClick={onOpenTrackOrder}
              className="hover:text-blue-200 transition-colors whitespace-nowrap cursor-pointer"
            >
              Track Order
            </button>
            <span className="text-blue-300/50 hidden sm:inline" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={onOpenAccount}
              className="hidden sm:inline-block hover:text-blue-200 transition-colors whitespace-nowrap cursor-pointer"
            >
              My Account
            </button>
            <span className="text-blue-300/50" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={onOpenWishlist}
              className="flex items-center gap-1 hover:text-blue-200 transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Wishlist</span>
              <Heart
                className={`w-3.5 h-3.5 ${
                  wishlistCount > 0 ? 'fill-rose-400 text-rose-400' : ''
                }`}
              />
              {wishlistCount > 0 && (
                <span className="tabular-nums text-[11px] font-semibold">
                  ({wishlistCount})
                </span>
              )}
            </button>
            <span className="text-blue-300/50" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={onOpenAuth}
              className="flex items-center gap-1.5 hover:text-blue-200 transition-colors whitespace-nowrap cursor-pointer"
            >
              <User className="w-3.5 h-3.5" />
              <span>{user ? user.name.split(' ')[0] : 'Login / Register'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main White Header: Brand + Search + Cart */}
      <div className="bg-white border-b border-slate-100">
        <div className="max-w-[1260px] mx-auto px-3 sm:px-5 py-2.5 flex flex-wrap lg:flex-nowrap items-center justify-between gap-4">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => {
              onSelectCategory('all');
              onNavigate('home');
            }}
            className="flex items-center gap-2.5 text-left cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-blue-600 rounded"
          >
            {/* Shopping Bag + Cart SVG Icon matching screenshot */}
            <svg
              width="42"
              height="42"
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="shrink-0"
            >
              <path
                d="M16 14C16 9.58172 19.5817 6 24 6C28.4183 6 32 9.58172 32 14"
                stroke="#0F53BA"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <path
                d="M8 14.5C8 13.1193 9.11929 12 10.5 12H37.5C38.8807 12 40 13.1193 40 14.5L42 39.5C42.1105 41.433 40.573 43 38.6368 43H9.3632C7.42702 43 5.88954 41.433 6 39.5L8 14.5Z"
                fill="url(#bagGrad)"
              />
              <path
                d="M15 21H18.2L20.4 30.5H31.8L34 23.5H19.5"
                stroke="white"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="21.5" cy="34.5" r="2" fill="white" />
              <circle cx="30.5" cy="34.5" r="2" fill="white" />
              <defs>
                <linearGradient
                  id="bagGrad"
                  x1="12"
                  y1="12"
                  x2="38"
                  y2="43"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#1D6BE1" />
                  <stop offset="1" stopColor="#0A3B8F" />
                </linearGradient>
              </defs>
            </svg>
            <div className="leading-none">
              <div className="text-[26px] sm:text-[29px] font-extrabold tracking-tight leading-none">
                <span className="text-[#0F52BA]">Dhaga</span>{' '}
                <span className="text-[#E11D2E]">Bazar</span>
              </div>
              <div className="text-[11px] font-semibold italic text-[#0F356E] tracking-tight mt-0.5 pl-10">
                Shop Smart... Live Better...
              </div>
            </div>
          </button>

          {/* Search Bar */}
          <form
            onSubmit={onSearchSubmit}
            className="order-3 lg:order-2 w-full lg:flex-1 lg:max-w-[540px] flex items-stretch"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search for products..."
              aria-label="Search for products"
              className="flex-1 h-10 px-4 text-[14px] text-slate-700 bg-white border border-slate-300 rounded-l-md focus:outline-none focus:border-[#1565D8]"
            />
            <button
              type="submit"
              aria-label="Search"
              className="h-10 px-5 bg-[#1565D8] hover:bg-[#0F53B9] text-white rounded-r-md flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <Search className="w-4 h-4 stroke-[2.5]" />
            </button>
          </form>

          {/* My Cart */}
          <button
            type="button"
            onClick={onOpenCart}
            className="order-2 lg:order-3 flex items-center gap-2.5 px-2 py-1 rounded-md hover:bg-slate-50 transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-blue-600"
          >
            <div className="relative">
              <ShoppingCart className="w-7 h-7 text-[#0A3D8F] stroke-[2]" />
              <span className="absolute -top-1.5 -right-2 min-w-[18px] h-[18px] px-1 rounded-full bg-[#E11D2E] text-white text-[11px] font-bold flex items-center justify-center tabular-nums leading-none">
                {cartCount}
              </span>
            </div>
            <div className="text-left leading-tight">
              <div className="text-[13px] font-bold text-[#0F356E]">My Cart</div>
              <div className="text-[12px] font-semibold text-slate-700 tabular-nums">
                {formatCurrency(cartTotal)}
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Primary Blue Navigation Bar */}
      <div className="bg-[#0B49A8] text-white">
        <div className="max-w-[1260px] mx-auto px-3 sm:px-5 flex items-center gap-2 sm:gap-4 h-11">
          {/* All Categories Anchor */}
          <button
            type="button"
            onClick={() => {
              if (window.innerWidth < 1024) {
                onToggleMobileCategories();
              } else {
                onSelectCategory('all');
                onNavigate('catalog');
              }
            }}
            className="w-[185px] sm:w-[228px] h-full px-3.5 bg-[#083A8C] hover:bg-[#063178] flex items-center justify-between text-[13.5px] font-semibold transition-colors cursor-pointer shrink-0"
          >
            <span className="flex items-center gap-2.5 whitespace-nowrap">
              <Menu className="w-4 h-4" />
              <span>All Categories</span>
            </span>
            <ChevronDown className="w-4 h-4 opacity-85" />
          </button>

          {/* Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar h-full"
          >
            <button
              type="button"
              onClick={() => {
                onSelectCategory('all');
                onNavigate('home');
              }}
              className={`h-full px-3.5 sm:px-4 flex items-center gap-1.5 text-[13.5px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeView === 'home' && selectedCategory === 'all'
                  ? 'bg-[#1D64CC] text-white'
                  : 'text-white/95 hover:bg-[#1657BA]'
              }`}
            >
              <Home className="w-4 h-4" />
              <span>Home</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('offers')}
              className={`h-full px-3.5 sm:px-4 flex items-center text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeView === 'offers'
                  ? 'bg-[#1D64CC] text-white font-semibold'
                  : 'text-white/95 hover:bg-[#1657BA]'
              }`}
            >
              Offers
            </button>

            <button
              type="button"
              onClick={() => onNavigate('about')}
              className={`h-full px-3.5 sm:px-4 flex items-center text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeView === 'about'
                  ? 'bg-[#1D64CC] text-white font-semibold'
                  : 'text-white/95 hover:bg-[#1657BA]'
              }`}
            >
              About Us
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className={`h-full px-3.5 sm:px-4 flex items-center text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeView === 'contact'
                  ? 'bg-[#1D64CC] text-white font-semibold'
                  : 'text-white/95 hover:bg-[#1657BA]'
              }`}
            >
              Contact Us
            </button>
          </nav>

          {!isAppInstalled && (
            <button
              type="button"
              onClick={onOpenInstallApp}
              className="ml-auto px-3 py-1.5 rounded-md bg-[#FFDC06] hover:bg-[#F5D200] text-[#0F172A] text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 stroke-[2.5]" />
              <span className="hidden sm:inline">Install App</span>
              <span className="sm:hidden">App</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
