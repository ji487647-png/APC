import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Star, Tag, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS, SAMPLE_ORDERS } from './data/catalog';
import {
  ActiveView,
  CartItem,
  CategoryId,
  OrderRecord,
  Product,
  UserSession,
} from './types';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { HeroAndTrust } from './components/HeroAndTrust';
import { ProductCard } from './components/ProductCard';
import { CartDrawer } from './components/CartDrawer';
import { ProductDetailModal } from './components/ProductDetailModal';
import {
  AuthAccountModal,
  TrackOrderModal,
  WishlistModal,
} from './components/StoreModals';
import { AboutView, ContactView } from './components/InfoViews';
import {
  InstallAppModal,
  OfflineIndicator,
} from './components/InstallAppModal';
import { usePWAInstall } from './hooks/usePWAInstall';

const STORAGE_KEYS = {
  CART: 'dhaga_bazar_cart_v1',
  WISHLIST: 'dhaga_bazar_wishlist_v1',
  ORDERS: 'dhaga_bazar_orders_v1',
  USER: 'dhaga_bazar_user_v1',
};

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [mobileCategoriesOpen, setMobileCategoriesOpen] = useState(false);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CART);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.WISHLIST);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ORDERS);
      return saved ? (JSON.parse(saved) as OrderRecord[]) : SAMPLE_ORDERS;
    } catch {
      return SAMPLE_ORDERS;
    }
  });

  const [user, setUser] = useState<UserSession | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.USER);
      return saved ? (JSON.parse(saved) as UserSession) : null;
    } catch {
      return null;
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [trackOrderId, setTrackOrderId] = useState<string | null>(null);
  const [authModalMode, setAuthModalMode] = useState<'auth' | 'account' | null>(
    null
  );
  const [detailProduct, setDetailProduct] = useState<Product | null>(null);
  const [isInstallModalOpen, setIsInstallModalOpen] = useState(false);
  const { isInstallable, isInstalled, platform, install } = usePWAInstall();

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEYS.USER);
      }
    } catch {
      // ignore
    }
  }, [user]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartTotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cart]
  );

  const wishlistedProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlist.includes(p.id)),
    [wishlist]
  );

  const topProducts = useMemo(
    () => PRODUCTS.filter((p) => p.isTopProduct),
    []
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) {
        return false;
      }
      if (activeView === 'offers' && p.discountPercent < 40) {
        return false;
      }
      if (q) {
        return (
          p.name.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [searchQuery, selectedCategory, activeView]);

  const handleAddToCart = (product: Product, variant?: string) => {
    const chosenVariant = variant || product.variants[0];
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.product.id === product.id && item.variant === chosenVariant
      );
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = {
          ...updated[idx],
          quantity: updated[idx].quantity + 1,
        };
        return updated;
      }
      return [...prev, { product, variant: chosenVariant, quantity: 1 }];
    });
  };

  const handleBuyNow = (product: Product, variant: string) => {
    handleAddToCart(product, variant);
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (
    productId: string,
    variant: string,
    delta: number
  ) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.variant === variant
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (productId: string, variant: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && item.variant === variant)
      )
    );
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handlePlaceOrder = (
    orderInput: Omit<OrderRecord, 'id' | 'createdAt' | 'status'>
  ): OrderRecord => {
    const newOrder: OrderRecord = {
      ...orderInput,
      id: `DB-${Math.floor(10500 + Math.random() * 89000)}`,
      createdAt: new Date().toISOString().slice(0, 10),
      status: 'Confirmed',
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    return newOrder;
  };

  const handleSelectCategory = (category: CategoryId) => {
    setSelectedCategory(category);
    setMobileCategoriesOpen(false);
    if (category === 'all') {
      if (activeView === 'catalog') setActiveView('home');
    } else {
      setActiveView('catalog');
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setActiveView('catalog');
    }
  };

  const showStorefrontHome =
    activeView === 'home' &&
    selectedCategory === 'all' &&
    searchQuery.trim() === '';

  const activeCategoryObj = CATEGORIES.find((c) => c.id === selectedCategory);

  return (
    <div className="min-h-screen flex flex-col bg-[#EEF3FA] text-[#1E293B]">
      <Header
        searchQuery={searchQuery}
        onSearchChange={(val) => {
          setSearchQuery(val);
          if (val.trim() && activeView === 'home') {
            setActiveView('catalog');
          } else if (!val.trim() && activeView === 'catalog' && selectedCategory === 'all') {
            setActiveView('home');
          }
        }}
        onSearchSubmit={handleSearchSubmit}
        cartCount={cartCount}
        cartTotal={cartTotal}
        wishlistCount={wishlist.length}
        activeView={activeView}
        selectedCategory={selectedCategory}
        user={user}
        onNavigate={(view) => {
          setActiveView(view);
          if (view === 'home') {
            setSearchQuery('');
            setSelectedCategory('all');
          }
        }}
        onSelectCategory={handleSelectCategory}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenTrackOrder={() => setTrackOrderId(orders[0]?.id || 'DB-10421')}
        onOpenAccount={() =>
          setAuthModalMode(user ? 'account' : 'auth')
        }
        onOpenAuth={() => setAuthModalMode(user ? 'account' : 'auth')}
        onToggleMobileCategories={() =>
          setMobileCategoriesOpen((prev) => !prev)
        }
        isAppInstalled={isInstalled}
        onOpenInstallApp={() => setIsInstallModalOpen(true)}
      />

      {/* Mobile Category Drawer */}
      {mobileCategoriesOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-3 py-3">
          <div className="max-w-[1260px] mx-auto">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-[#0F356E]">
                Browse Categories
              </span>
              <button
                type="button"
                onClick={() => setMobileCategoriesOpen(false)}
                className="p-1 text-slate-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => handleSelectCategory('all')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold ${
                  selectedCategory === 'all'
                    ? 'bg-[#0B49A8] text-white'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                All Products
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold ${
                    selectedCategory === cat.id
                      ? 'bg-[#0B49A8] text-white'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main Content Container */}
      <main className="flex-1 w-full max-w-[1260px] mx-auto px-3 sm:px-5 py-3.5">
        <div className="flex flex-col lg:flex-row gap-3.5 items-start">
          {/* Left Sidebar (Desktop always visible; Mobile below content or toggled above) */}
          <div className="hidden lg:block">
            <Sidebar
              selectedCategory={selectedCategory}
              onSelectCategory={handleSelectCategory}
              onOpenOffers={() => {
                setSelectedCategory('all');
                setActiveView('offers');
              }}
            />
          </div>

          {/* Right Main Stage */}
          <div className="flex-1 min-w-0 w-full flex flex-col gap-3">
            {showStorefrontHome ? (
              <>
                <HeroAndTrust
                  onShopNow={() => {
                    setSelectedCategory('all');
                    setActiveView('offers');
                  }}
                />

                {/* Top Products Section matching screenshot */}
                <section
                  aria-labelledby="top-products-heading"
                  className="bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden"
                >
                  <div className="border-b border-slate-100 flex items-center justify-between pr-4">
                    <div className="bg-[#0B49A8] text-white px-4 py-2 rounded-br-xl flex items-center gap-2">
                      <Star className="w-4 h-4 fill-white text-white" />
                      <h2
                        id="top-products-heading"
                        className="text-[15px] font-bold tracking-tight"
                      >
                        Top Products
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCategory('all');
                        setActiveView('catalog');
                      }}
                      className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#0F356E] hover:text-[#1565D8] transition-colors cursor-pointer"
                    >
                      <span>View All</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="p-3.5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                    {topProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        isWishlisted={wishlist.includes(product.id)}
                        onAddToCart={handleAddToCart}
                        onToggleWishlist={handleToggleWishlist}
                        onOpenDetail={setDetailProduct}
                      />
                    ))}
                  </div>
                </section>

                {/* Mobile Big Shopping Sale Banner */}
                <div className="lg:hidden">
                  <button
                    type="button"
                    onClick={() => setActiveView('offers')}
                    className="w-full max-w-[260px] mx-auto block rounded-xl overflow-hidden shadow-xs"
                  >
                    <img
                      src="/assets/images/big_sale_promo.jpg"
                      alt="Big Shopping Sale - Save More, Shop More"
                      referrerPolicy="no-referrer"
                      className="w-full h-auto block"
                    />
                  </button>
                </div>
              </>
            ) : activeView === 'about' ? (
              <AboutView
                onExplore={() => {
                  setSelectedCategory('all');
                  setActiveView('home');
                }}
              />
            ) : activeView === 'contact' ? (
              <ContactView />
            ) : (
              /* Offers / Category / Search Catalog View */
              <section className="bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden">
                <div className="px-4 py-3 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#0B49A8] text-white flex items-center justify-center">
                      {activeView === 'offers' ? (
                        <Tag className="w-4 h-4" />
                      ) : (
                        <Star className="w-4 h-4 fill-white" />
                      )}
                    </div>
                    <div>
                      <h1 className="text-[16px] font-extrabold text-[#0F356E]">
                        {searchQuery.trim()
                          ? `Search results for "${searchQuery.trim()}"`
                          : activeView === 'offers'
                          ? 'Big Shopping Sale Offers'
                          : activeCategoryObj
                          ? activeCategoryObj.name
                          : 'All Products'}
                      </h1>
                      <p className="text-xs text-slate-500 tabular-nums">
                        {filteredProducts.length} product
                        {filteredProducts.length === 1 ? '' : 's'} available
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {(selectedCategory !== 'all' || searchQuery.trim()) && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCategory('all');
                          setSearchQuery('');
                          setActiveView('home');
                        }}
                        className="px-3 py-1.5 rounded-md border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                      >
                        Reset Filters
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCategory('all');
                        setSearchQuery('');
                        setActiveView('home');
                      }}
                      className="px-3 py-1.5 rounded-md bg-[#EEF5FF] text-[#0F52BA] text-xs font-bold hover:bg-blue-100 cursor-pointer"
                    >
                      Back to Home
                    </button>
                  </div>
                </div>

                {/* Quick category filter pills */}
                <div className="px-4 py-2.5 bg-slate-50/80 border-b border-slate-100 flex items-center gap-1.5 overflow-x-auto">
                  <button
                    type="button"
                    onClick={() => setSelectedCategory('all')}
                    className={`px-3 py-1 rounded-md text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                      selectedCategory === 'all'
                        ? 'bg-[#0B49A8] text-white'
                        : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    All
                  </button>
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`px-3 py-1 rounded-md text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                        selectedCategory === cat.id
                          ? 'bg-[#0B49A8] text-white'
                          : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>

                {filteredProducts.length === 0 ? (
                  <div className="p-10 text-center">
                    <p className="text-sm font-bold text-slate-700">
                      No matching products found
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Try clearing your search or selecting another category.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCategory('all');
                        setSearchQuery('');
                        setActiveView('home');
                      }}
                      className="mt-4 px-4 py-2 rounded-md bg-[#1565D8] text-white text-xs font-semibold cursor-pointer"
                    >
                      Return to Top Products
                    </button>
                  </div>
                ) : (
                  <div className="p-3.5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                    {filteredProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        isWishlisted={wishlist.includes(product.id)}
                        onAddToCart={handleAddToCart}
                        onToggleWishlist={handleToggleWishlist}
                        onOpenDetail={setDetailProduct}
                      />
                    ))}
                  </div>
                )}
              </section>
            )}
          </div>
        </div>
      </main>

      {/* Clean Minimal Footer */}
      <footer className="bg-white border-t border-slate-200 mt-4">
        <div className="max-w-[1260px] mx-auto px-3 sm:px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <div>
            <span className="font-bold text-[#0F52BA]">Dhaga</span>{' '}
            <span className="font-bold text-[#E11D2E]">Bazar</span> — Shop Smart... Live Better... © 2026
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
                setActiveView('home');
              }}
              className="hover:text-[#0F52BA] cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => setActiveView('offers')}
              className="hover:text-[#0F52BA] cursor-pointer"
            >
              Offers
            </button>
            <button
              type="button"
              onClick={() => setActiveView('about')}
              className="hover:text-[#0F52BA] cursor-pointer"
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => setActiveView('contact')}
              className="hover:text-[#0F52BA] cursor-pointer"
            >
              Contact Us
            </button>
            <button
              type="button"
              onClick={() => setTrackOrderId(orders[0]?.id || 'DB-10421')}
              className="hover:text-[#0F52BA] cursor-pointer"
            >
              Track Order
            </button>
            <button
              type="button"
              onClick={() => setIsInstallModalOpen(true)}
              className="hover:text-[#0F52BA] font-semibold cursor-pointer"
            >
              Mobile &amp; PC App
            </button>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        user={user}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onPlaceOrder={handlePlaceOrder}
        onTrackOrder={(orderId) => setTrackOrderId(orderId)}
      />

      <ProductDetailModal
        product={detailProduct}
        isWishlisted={
          detailProduct ? wishlist.includes(detailProduct.id) : false
        }
        onClose={() => setDetailProduct(null)}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
        onToggleWishlist={handleToggleWishlist}
      />

      <WishlistModal
        isOpen={isWishlistOpen}
        products={wishlistedProducts}
        onClose={() => setIsWishlistOpen(false)}
        onMoveToCart={(product) => {
          handleAddToCart(product);
          handleToggleWishlist(product.id);
        }}
        onRemoveWishlist={handleToggleWishlist}
      />

      <TrackOrderModal
        isOpen={trackOrderId !== null}
        orders={orders}
        initialOrderId={trackOrderId || ''}
        onClose={() => setTrackOrderId(null)}
      />

      <AuthAccountModal
        isOpen={authModalMode !== null}
        mode={authModalMode || 'auth'}
        user={user}
        orders={orders}
        onClose={() => setAuthModalMode(null)}
        onLogin={(session) => setUser(session)}
        onLogout={() => setUser(null)}
        onTrackOrder={(orderId) => setTrackOrderId(orderId)}
      />

      <InstallAppModal
        isOpen={isInstallModalOpen}
        isInstallable={isInstallable}
        isInstalled={isInstalled}
        detectedPlatform={platform}
        onInstallClick={install}
        onClose={() => setIsInstallModalOpen(false)}
      />

      <OfflineIndicator />
    </div>
  );
}
