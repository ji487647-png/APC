import React, { useState } from 'react';
import {
  Check,
  Heart,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
  X,
} from 'lucide-react';
import { Product } from '../types';
import { ProductVisual } from './ProductVisual';

interface ProductDetailModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, variant: string) => void;
  onBuyNow: (product: Product, variant: string) => void;
  onToggleWishlist: (productId: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  isWishlisted,
  onClose,
  onAddToCart,
  onBuyNow,
  onToggleWishlist,
}) => {
  const [selectedVariant, setSelectedVariant] = useState<string>(
    product?.variants[0] ?? ''
  );
  const [addedFeedback, setAddedFeedback] = useState(false);

  if (!product) return null;

  const activeVariant = product.variants.includes(selectedVariant)
    ? selectedVariant
    : product.variants[0];

  const handleAdd = () => {
    onAddToCart(product, activeVariant);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-[1px]">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
        className="w-full max-w-2xl bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden"
      >
        <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between">
          <span className="text-xs font-semibold text-[#0F52BA]">
            {product.categoryLabel}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="p-1.5 rounded-md text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
          {/* Left Visual */}
          <div className="relative bg-white border border-slate-200 rounded-lg p-6 flex items-center justify-center h-[240px]">
            <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#E11D2E] text-white text-xs font-bold tabular-nums">
              -{product.discountPercent}%
            </span>
            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              aria-label="Toggle wishlist"
              className="absolute top-3 right-3 p-1.5 rounded-full bg-slate-50 hover:bg-rose-50 text-slate-500 hover:text-[#E11D2E] cursor-pointer"
            >
              <Heart
                className={`w-4 h-4 ${
                  isWishlisted ? 'fill-[#E11D2E] text-[#E11D2E]' : ''
                }`}
              />
            </button>
            <ProductVisual product={product} className="max-h-[180px]" />
          </div>

          {/* Right Purchase Module */}
          <div className="space-y-4">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 leading-snug">
                {product.name}
              </h2>
              <div className="mt-1.5 flex items-center gap-2 text-xs text-slate-600 tabular-nums">
                <span className="inline-flex items-center gap-1 font-bold text-amber-600">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                  {product.rating.toFixed(1)}
                </span>
                <span aria-hidden="true">·</span>
                <span>{product.reviewCount} verified reviews</span>
                <span aria-hidden="true">·</span>
                <span className="text-emerald-700 font-semibold">In Stock</span>
              </div>
            </div>

            <div className="flex items-baseline gap-2.5 tabular-nums">
              <span className="text-2xl font-extrabold text-[#E11D2E]">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              <span className="text-sm text-slate-400 line-through">
                ₹{product.mrp.toLocaleString('en-IN')}
              </span>
              <span className="text-xs font-bold text-emerald-700">
                Save ₹{(product.mrp - product.price).toLocaleString('en-IN')}
              </span>
            </div>

            <p className="text-[13px] text-slate-600 leading-relaxed">
              {product.description}
            </p>

            {/* Variant Selection */}
            <div>
              <span className="block text-xs font-bold text-slate-700 mb-1.5">
                Select Option
              </span>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => (
                  <button
                    key={variant}
                    type="button"
                    onClick={() => setSelectedVariant(variant)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                      activeVariant === variant
                        ? 'bg-[#EEF5FF] border-[#1565D8] text-[#0F52BA]'
                        : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {variant}
                  </button>
                ))}
              </div>
            </div>

            {/* Highlights */}
            <ul className="space-y-1 text-xs text-slate-600">
              {product.highlights.map((hl) => (
                <li key={hl} className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#0F52BA] shrink-0" />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>

            {/* Actions */}
            <div className="pt-1 flex gap-2.5">
              <button
                type="button"
                onClick={handleAdd}
                className={`flex-1 py-2.5 px-4 rounded-md text-sm font-semibold text-white flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                  addedFeedback
                    ? 'bg-emerald-600 hover:bg-emerald-700'
                    : 'bg-[#1565D8] hover:bg-[#0F53B9]'
                }`}
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  onBuyNow(product, activeVariant);
                  onClose();
                }}
                className="px-5 py-2.5 rounded-md bg-[#E11D2E] hover:bg-[#C81625] text-white text-sm font-semibold cursor-pointer transition-colors"
              >
                Buy Now
              </button>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center gap-4 text-[11.5px] text-slate-500">
              <span className="flex items-center gap-1">
                <Truck className="w-3.5 h-3.5 text-[#0F52BA]" />
                Free Delivery ≥ ₹499
              </span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0F52BA]" />
                Cash on Delivery Available
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
