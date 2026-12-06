import React, { useState } from 'react';
import {
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { CartItem, OrderRecord, UserSession } from '../types';
import { ProductVisual } from './ProductVisual';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  user: UserSession | null;
  onClose: () => void;
  onUpdateQuantity: (productId: string, variant: string, delta: number) => void;
  onRemoveItem: (productId: string, variant: string) => void;
  onPlaceOrder: (order: Omit<OrderRecord, 'id' | 'createdAt' | 'status'>) => OrderRecord;
  onTrackOrder: (orderId: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  user,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onPlaceOrder,
  onTrackOrder,
}) => {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [customerName, setCustomerName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [address, setAddress] = useState('');
  const [pincode, setPincode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'UPI' | 'Card'>('COD');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const mrpTotal = items.reduce(
    (sum, item) => sum + item.product.mrp * item.quantity,
    0
  );
  const totalSavings = mrpTotal - subtotal;
  const deliveryFee = subtotal === 0 || subtotal >= 499 ? 0 : 49;
  const grandTotal = subtotal + deliveryFee;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim() || !/^\d{6}$/.test(pincode.trim())) {
      setFormError('Please enter your name, phone number, full address, and a valid 6-digit PIN code.');
      return;
    }
    setFormError('');
    const order = onPlaceOrder({
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      pincode: pincode.trim(),
      paymentMethod,
      items,
      total: grandTotal,
    });
    setConfirmedOrder(order);
    setStep('confirmed');
  };

  const resetAndClose = () => {
    setStep('cart');
    setConfirmedOrder(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/45 backdrop-blur-[1px]">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Cart"
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col"
      >
        {/* Drawer Header */}
        <div className="px-5 py-4 bg-[#0B49A8] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5" />
            <h2 className="text-[16px] font-bold">
              {step === 'cart' && `My Cart (${items.reduce((s, i) => s + i.quantity, 0)})`}
              {step === 'checkout' && 'Delivery & Payment'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close cart"
            className="p-1.5 rounded-md hover:bg-white/15 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {step === 'confirmed' && confirmedOrder ? (
            <div className="py-6 text-center">
              <div className="w-14 h-14 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Order {confirmedOrder.id} Confirmed
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Preparing shipment for {confirmedOrder.customerName} ({confirmedOrder.pincode}).
              </p>

              <div className="mt-5 p-4 rounded-lg bg-slate-50 border border-slate-200 text-left text-sm space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500">Order ID</span>
                  <span className="font-bold text-[#0F52BA] tabular-nums">{confirmedOrder.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Payment Mode</span>
                  <span className="font-semibold">{confirmedOrder.paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Total Amount</span>
                  <span className="font-bold text-[#E11D2E] tabular-nums">
                    ₹{confirmedOrder.total.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    const id = confirmedOrder.id;
                    resetAndClose();
                    onTrackOrder(id);
                  }}
                  className="w-full py-2.5 px-4 rounded-md bg-[#1565D8] hover:bg-[#0F53B9] text-white font-semibold text-sm cursor-pointer transition-colors"
                >
                  Track This Order
                </button>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="w-full py-2.5 px-4 rounded-md border border-slate-300 text-slate-700 hover:bg-slate-50 font-semibold text-sm cursor-pointer transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-full bg-blue-50 text-[#0F52BA] flex items-center justify-center mb-3">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <p className="text-[16px] font-bold text-slate-800">Your cart is empty</p>
              <p className="text-[13px] text-slate-500 mt-1 max-w-[240px]">
                Add fashion, electronics, or daily essentials from Dhaga Bazar to get started.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="mt-5 px-5 py-2 rounded-md bg-[#1565D8] hover:bg-[#0F53B9] text-white text-sm font-semibold cursor-pointer transition-colors"
              >
                Explore Products
              </button>
            </div>
          ) : step === 'cart' ? (
            <div className="space-y-3">
              {/* Free delivery notice */}
              <div className="px-3 py-2 rounded-md bg-[#EEF5FF] text-[#0F356E] text-xs font-medium">
                {subtotal >= 499
                  ? 'You qualify for FREE delivery across India.'
                  : `Add ₹${(499 - subtotal).toLocaleString('en-IN')} more for FREE delivery.`}
              </div>

              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.variant}`}
                  className="flex gap-3 p-3 rounded-lg border border-slate-200 bg-white"
                >
                  <div className="w-16 h-16 rounded bg-white border border-slate-100 flex items-center justify-center shrink-0 p-1">
                    <ProductVisual product={item.product} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="text-[13.5px] font-bold text-slate-800 truncate">
                          {item.product.name}
                        </h4>
                        <p className="text-[11.5px] text-slate-500">
                          Option: {item.variant}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.product.id, item.variant)}
                        aria-label={`Remove ${item.product.name}`}
                        className="text-slate-400 hover:text-[#E11D2E] p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-baseline gap-1.5 tabular-nums">
                        <span className="text-[14px] font-bold text-[#E11D2E]">
                          ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                        </span>
                        <span className="text-[11.5px] text-slate-400 line-through">
                          ₹{(item.product.mrp * item.quantity).toLocaleString('en-IN')}
                        </span>
                      </div>

                      <div className="flex items-center border border-slate-300 rounded-md overflow-hidden">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.product.id, item.variant, -1)}
                          aria-label="Decrease quantity"
                          className="px-2 py-1 text-slate-700 hover:bg-slate-100 cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-bold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.product.id, item.variant, 1)}
                          aria-label="Increase quantity"
                          className="px-2 py-1 text-slate-700 hover:bg-slate-100 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-3.5">
              {formError && (
                <div className="p-2.5 rounded-md bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
                  {formError}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter full name"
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

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Delivery Address
                </label>
                <textarea
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House No, Street, Landmark, City, State"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#1565D8]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  6-Digit PIN Code
                </label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                  placeholder="e.g. 560038"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#1565D8] tabular-nums"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Payment Method
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {(['COD', 'UPI', 'Card'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`py-2 px-2 rounded-md text-xs font-semibold border cursor-pointer transition-colors ${
                        paymentMethod === method
                          ? 'bg-[#EEF5FF] border-[#1565D8] text-[#0F52BA]'
                          : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {method === 'COD' ? 'Cash on Delivery' : method}
                    </button>
                  ))}
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
            <div className="space-y-1 text-sm tabular-nums">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-emerald-700 font-medium">
                <span>Total Savings</span>
                <span>-₹{totalSavings.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Delivery</span>
                <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
              </div>
              <div className="flex justify-between text-[15px] font-extrabold text-slate-900 pt-1.5 border-t border-slate-200">
                <span>Total Payable</span>
                <span className="text-[#E11D2E]">₹{grandTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-2.5 px-4 rounded-md bg-[#1565D8] hover:bg-[#0F53B9] text-white font-semibold text-sm cursor-pointer transition-colors"
              >
                Proceed to Checkout
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="px-4 py-2.5 rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 text-sm font-semibold cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="flex-1 py-2.5 px-4 rounded-md bg-[#E11D2E] hover:bg-[#C81625] text-white font-semibold text-sm cursor-pointer transition-colors"
                >
                  Place Order (₹{grandTotal.toLocaleString('en-IN')})
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
