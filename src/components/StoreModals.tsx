import React, { useState } from 'react';
import {
  CheckCircle2,
  Heart,
  LogOut,
  Package,
  ShoppingCart,
  Trash2,
  User,
  X,
} from 'lucide-react';
import { OrderRecord, Product, UserSession } from '../types';
import { ProductVisual } from './ProductVisual';

interface WishlistModalProps {
  isOpen: boolean;
  products: Product[];
  onClose: () => void;
  onMoveToCart: (product: Product) => void;
  onRemoveWishlist: (productId: string) => void;
}

export const WishlistModal: React.FC<WishlistModalProps> = ({
  isOpen,
  products,
  onClose,
  onMoveToCart,
  onRemoveWishlist,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-[1px]">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Wishlist"
        className="w-full max-w-lg bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden"
      >
        <div className="px-5 py-3.5 bg-[#0B49A8] text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 fill-rose-400 text-rose-400" />
            <h2 className="text-[15px] font-bold">My Wishlist ({products.length})</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="p-1 rounded hover:bg-white/15 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 max-h-[70vh] overflow-y-auto">
          {products.length === 0 ? (
            <div className="py-10 text-center">
              <Heart className="w-10 h-10 text-slate-300 mx-auto mb-2" />
              <p className="font-bold text-slate-700">Your wishlist is empty</p>
              <p className="text-xs text-slate-500 mt-1">
                Tap the heart icon on any product to save it for later.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center gap-3 p-3 border border-slate-200 rounded-lg"
                >
                  <div className="w-16 h-16 bg-white border border-slate-100 rounded p-1 flex items-center justify-center shrink-0">
                    <ProductVisual product={product} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold text-slate-800 truncate">
                      {product.name}
                    </div>
                    <div className="mt-0.5 flex items-baseline gap-1.5 tabular-nums">
                      <span className="text-sm font-bold text-[#E11D2E]">
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-slate-400 line-through">
                        ₹{product.mrp.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onMoveToCart(product)}
                      className="px-3 py-1.5 rounded-md bg-[#1565D8] hover:bg-[#0F53B9] text-white text-xs font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveWishlist(product.id)}
                      aria-label={`Remove ${product.name}`}
                      className="p-1.5 text-slate-400 hover:text-[#E11D2E] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

interface TrackOrderModalProps {
  isOpen: boolean;
  orders: OrderRecord[];
  initialOrderId?: string;
  onClose: () => void;
}

export const TrackOrderModal: React.FC<TrackOrderModalProps> = ({
  isOpen,
  orders,
  initialOrderId = '',
  onClose,
}) => {
  const [queryId, setQueryId] = useState(initialOrderId || orders[0]?.id || 'DB-10421');
  const [searchedId, setSearchedId] = useState(initialOrderId || orders[0]?.id || 'DB-10421');

  if (!isOpen) return null;

  const matchedOrder = orders.find(
    (o) => o.id.toLowerCase() === searchedId.trim().toLowerCase()
  );

  const steps: OrderRecord['status'][] = [
    'Confirmed',
    'Packed',
    'In Transit',
    'Delivered',
  ];
  const activeStepIndex = matchedOrder
    ? steps.indexOf(matchedOrder.status)
    : -1;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-[1px]">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Track Order"
        className="w-full max-w-lg bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden"
      >
        <div className="px-5 py-3.5 bg-[#0B49A8] text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Package className="w-5 h-5" />
            <h2 className="text-[15px] font-bold">Track Your Order</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close track order"
            className="p-1 rounded hover:bg-white/15 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSearchedId(queryId);
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={queryId}
              onChange={(e) => setQueryId(e.target.value)}
              placeholder="Enter Order ID (e.g. DB-10421)"
              className="flex-1 px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#1565D8]"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-md bg-[#1565D8] hover:bg-[#0F53B9] text-white text-sm font-semibold cursor-pointer"
            >
              Track
            </button>
          </form>

          {orders.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span>Recent IDs:</span>
              {orders.slice(0, 4).map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => {
                    setQueryId(o.id);
                    setSearchedId(o.id);
                  }}
                  className="text-[#0F52BA] font-semibold hover:underline cursor-pointer tabular-nums"
                >
                  {o.id}
                </button>
              ))}
            </div>
          )}

          {matchedOrder ? (
            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-500">Order ID</div>
                  <div className="text-sm font-extrabold text-[#0F52BA] tabular-nums">
                    {matchedOrder.id}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-500">Total ({matchedOrder.paymentMethod})</div>
                  <div className="text-sm font-bold text-[#E11D2E] tabular-nums">
                    ₹{matchedOrder.total.toLocaleString('en-IN')}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2 pt-1">
                {steps.map((s, idx) => {
                  const done = idx <= activeStepIndex;
                  return (
                    <div key={s} className="text-center">
                      <div
                        className={`w-7 h-7 mx-auto rounded-full flex items-center justify-center text-xs font-bold ${
                          done
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-200 text-slate-500'
                        }`}
                      >
                        {done ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                      </div>
                      <div
                        className={`mt-1 text-[11px] font-semibold ${
                          done ? 'text-slate-900' : 'text-slate-400'
                        }`}
                      >
                        {s}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="text-xs text-slate-600 border-t border-slate-200 pt-2.5">
                Delivering to <span className="font-semibold">{matchedOrder.customerName}</span> — {matchedOrder.address} ({matchedOrder.pincode})
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs">
              No order found matching &ldquo;{searchedId}&rdquo;. Try <span className="font-bold">DB-10421</span> or place a new order from your cart.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

interface AuthAccountModalProps {
  isOpen: boolean;
  mode: 'auth' | 'account';
  user: UserSession | null;
  orders: OrderRecord[];
  onClose: () => void;
  onLogin: (session: UserSession) => void;
  onLogout: () => void;
  onTrackOrder: (orderId: string) => void;
}

export const AuthAccountModal: React.FC<AuthAccountModalProps> = ({
  isOpen,
  mode,
  user,
  orders,
  onClose,
  onLogin,
  onLogout,
  onTrackOrder,
}) => {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const displayName = name.trim() || email.split('@')[0] || 'Shopper';
    onLogin({
      name: displayName,
      email: email.trim(),
      phone: phone.trim() || '+91 98765 43210',
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-[1px]">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={user ? 'My Account' : 'Login or Register'}
        className="w-full max-w-md bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden"
      >
        <div className="px-5 py-3.5 bg-[#0B49A8] text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <User className="w-5 h-5" />
            <h2 className="text-[15px] font-bold">
              {user ? 'My Dhaga Bazar Account' : isRegister ? 'Create Account' : 'Login to Dhaga Bazar'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1 rounded hover:bg-white/15 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5">
          {user && mode === 'account' ? (
            <div className="space-y-4">
              <div className="p-3.5 rounded-lg bg-[#EEF5FF] border border-blue-100">
                <div className="text-sm font-bold text-[#0F356E]">{user.name}</div>
                <div className="text-xs text-slate-600 mt-0.5">{user.email}</div>
                <div className="text-xs text-slate-600 tabular-nums">{user.phone}</div>
              </div>

              <div>
                <h3 className="text-xs font-bold text-slate-700 mb-2">
                  Recent Orders ({orders.length})
                </h3>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="p-2.5 rounded border border-slate-200 flex items-center justify-between text-xs"
                    >
                      <div>
                        <div className="font-bold text-[#0F52BA] tabular-nums">{order.id}</div>
                        <div className="text-slate-500">
                          {order.status} · ₹{order.total.toLocaleString('en-IN')}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onTrackOrder(order.id);
                        }}
                        className="px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 font-semibold text-slate-700 cursor-pointer"
                      >
                        Track
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onLogout();
                  onClose();
                }}
                className="w-full py-2 px-4 rounded-md border border-rose-200 text-[#E11D2E] hover:bg-rose-50 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          ) : user ? (
            <div className="text-center py-4 space-y-4">
              <p className="text-sm text-slate-700">
                Signed in as <span className="font-bold">{user.name}</span> ({user.email}).
              </p>
              <button
                type="button"
                onClick={() => {
                  onLogout();
                  onClose();
                }}
                className="px-4 py-2 rounded-md border border-rose-200 text-[#E11D2E] hover:bg-rose-50 text-xs font-bold cursor-pointer"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              {isRegister && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#1565D8]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#1565D8]"
                    />
                  </div>
                </>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#1565D8]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Password
                </label>
                <input
                  type="password"
                  required
                  minLength={4}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#1565D8]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-md bg-[#1565D8] hover:bg-[#0F53B9] text-white text-sm font-semibold cursor-pointer transition-colors"
              >
                {isRegister ? 'Create Account' : 'Login'}
              </button>

              <div className="text-center text-xs text-slate-600 pt-1">
                {isRegister ? 'Already have an account?' : 'New to Dhaga Bazar?'}{' '}
                <button
                  type="button"
                  onClick={() => setIsRegister((prev) => !prev)}
                  className="text-[#0F52BA] font-bold hover:underline cursor-pointer"
                >
                  {isRegister ? 'Login here' : 'Register now'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
