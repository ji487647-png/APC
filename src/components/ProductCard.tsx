import React, { useState } from 'react';
import { Check, Heart, ShoppingCart } from 'lucide-react';
import { Product } from '../types';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onAddToCart: (product: Product, variant?: string) => void;
  onToggleWishlist: (productId: string) => void;
  onOpenDetail: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onAddToCart,
  onToggleWishlist,
  onOpenDetail,
}) => {
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, product.variants[0]);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <article className="group bg-white border border-slate-200/90 rounded-lg p-3 flex flex-col justify-between transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md">
      <div>
        {/* Badge + Wishlist Row */}
        <div className="flex items-center justify-between mb-1">
          <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#E11D2E] text-white text-[11px] font-bold tabular-nums leading-tight">
            -{product.discountPercent}%
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product.id);
            }}
            aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
            className={`p-1 rounded-full transition-opacity cursor-pointer ${
              isWishlisted
                ? 'opacity-100 text-[#E11D2E]'
                : 'opacity-0 group-hover:opacity-100 focus:opacity-100 text-slate-400 hover:text-[#E11D2E]'
            }`}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#E11D2E]' : ''}`} />
          </button>
        </div>

        {/* Product Image */}
        <button
          type="button"
          onClick={() => onOpenDetail(product)}
          className="w-full h-[112px] flex items-center justify-center bg-white rounded mb-2.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600"
        >
          <ProductVisual product={product} className="transition-transform duration-200 group-hover:scale-105" />
        </button>
      </div>

      {/* Product Title, Price & CTA */}
      <div className="text-center">
        <button
          type="button"
          onClick={() => onOpenDetail(product)}
          className="text-[13.5px] font-bold text-[#1E293B] hover:text-[#0F52BA] transition-colors line-clamp-1 w-full cursor-pointer"
          title={product.name}
        >
          {product.name}
        </button>

        <div className="mt-1 mb-2.5 flex items-baseline justify-center gap-1.5 tabular-nums">
          <span className="text-[14px] font-extrabold text-[#E11D2E]">
            ₹{product.price.toLocaleString('en-IN')}
          </span>
          <span className="text-[12px] text-slate-400 line-through">
            ₹{product.mrp.toLocaleString('en-IN')}
          </span>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className={`w-full py-1.5 px-3 rounded-md text-[12.5px] font-semibold text-white flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
            justAdded
              ? 'bg-emerald-600 hover:bg-emerald-700'
              : 'bg-[#1565D8] hover:bg-[#0F53B9]'
          }`}
        >
          {justAdded ? (
            <>
              <Check className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Added</span>
            </>
          ) : (
            <>
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>Add to Cart</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
};
