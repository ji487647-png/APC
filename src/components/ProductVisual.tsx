import React, { useState } from 'react';
import { Package } from 'lucide-react';
import { Product } from '../types';

interface ProductVisualProps {
  product: Product;
  className?: string;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  product,
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (product.image && !imgFailed) {
    return (
      <img
        src={product.image}
        alt={product.name}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`max-h-full max-w-full object-contain select-none ${className}`}
      />
    );
  }

  // Clean custom SVG product art for secondary catalog items
  switch (product.svgType) {
    case 'kids-hoodie':
      return (
        <svg viewBox="0 0 120 110" className={`w-24 h-24 ${className}`} aria-hidden="true">
          <path
            d="M40 22C40 14 80 14 80 22L94 34L88 52L78 48V88H42V48L32 52L26 34L40 22Z"
            fill="#F59E0B"
            stroke="#B45309"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M44 22C48 30 72 30 76 22" fill="#D97706" />
          <rect x="47" y="56" width="26" height="16" rx="4" fill="#FDE68A" />
          <line x1="54" y1="28" x2="54" y2="42" stroke="#FFFBEB" strokeWidth="2" strokeLinecap="round" />
          <line x1="66" y1="28" x2="66" y2="42" stroke="#FFFBEB" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'kurta-set':
      return (
        <svg viewBox="0 0 120 110" className={`w-24 h-24 ${className}`} aria-hidden="true">
          <path
            d="M44 16H76L92 34L84 48L76 42V94H44V42L36 48L28 34L44 16Z"
            fill="#DB2777"
            stroke="#9D174D"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M52 16L60 36L68 16" fill="none" stroke="#FDE047" strokeWidth="2.5" />
          <line x1="60" y1="36" x2="60" y2="54" stroke="#FDE047" strokeWidth="2" />
          <circle cx="60" cy="43" r="1.5" fill="#FDE047" />
          <circle cx="60" cy="50" r="1.5" fill="#FDE047" />
        </svg>
      );
    case 'earbuds':
      return (
        <svg viewBox="0 0 120 110" className={`w-24 h-24 ${className}`} aria-hidden="true">
          <rect x="30" y="34" width="60" height="52" rx="18" fill="#1E3A8A" stroke="#0F172A" strokeWidth="2.5" />
          <path d="M30 52H90" stroke="#60A5FA" strokeWidth="2" />
          <circle cx="60" cy="64" r="3" fill="#38BDF8" />
          <path d="M44 26C44 20 52 20 52 26V36H44V26Z" fill="#E2E8F0" stroke="#475569" strokeWidth="2" />
          <path d="M68 26C68 20 76 20 76 26V36H68V26Z" fill="#E2E8F0" stroke="#475569" strokeWidth="2" />
        </svg>
      );
    case 'kettle':
      return (
        <svg viewBox="0 0 120 110" className={`w-24 h-24 ${className}`} aria-hidden="true">
          <path d="M36 32H78L82 86H32L36 32Z" fill="#E2E8F0" stroke="#475569" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M36 32L24 38L34 46" fill="#CBD5E1" stroke="#475569" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M79 40H92C96 40 96 70 92 70H81" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
          <rect x="30" y="86" width="54" height="8" rx="3" fill="#1E293B" />
          <rect x="44" y="24" width="26" height="8" rx="2" fill="#1E293B" />
        </svg>
      );
    case 'skincare':
      return (
        <svg viewBox="0 0 120 110" className={`w-24 h-24 ${className}`} aria-hidden="true">
          <rect x="34" y="38" width="26" height="52" rx="6" fill="#FB923C" stroke="#C2410C" strokeWidth="2.5" />
          <rect x="41" y="24" width="12" height="14" rx="2" fill="#1E293B" />
          <rect x="64" y="54" width="28" height="36" rx="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
          <rect x="66" y="47" width="24" height="7" rx="2" fill="#1E293B" />
        </svg>
      );
    case 'backpack':
      return (
        <svg viewBox="0 0 120 110" className={`w-24 h-24 ${className}`} aria-hidden="true">
          <path d="M48 22C48 14 72 14 72 22" fill="none" stroke="#1E293B" strokeWidth="3.5" />
          <rect x="32" y="24" width="56" height="68" rx="16" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="2.5" />
          <rect x="40" y="54" width="40" height="28" rx="8" fill="#1E40AF" stroke="#93C5FD" strokeWidth="1.5" />
          <line x1="42" y1="42" x2="78" y2="42" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'sunglasses':
      return (
        <svg viewBox="0 0 120 110" className={`w-24 h-24 ${className}`} aria-hidden="true">
          <rect x="18" y="42" width="36" height="26" rx="6" fill="#0F172A" stroke="#334155" strokeWidth="2.5" />
          <rect x="66" y="42" width="36" height="26" rx="6" fill="#0F172A" stroke="#334155" strokeWidth="2.5" />
          <path d="M54 49C58 46 62 46 66 49" fill="none" stroke="#0F172A" strokeWidth="3" />
          <line x1="25" y1="48" x2="34" y2="57" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
          <line x1="73" y1="48" x2="82" y2="57" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <div className="w-full h-full flex flex-col items-center justify-center bg-slate-50 rounded text-slate-400">
          <Package className="w-8 h-8 mb-1" />
          <span className="text-[11px] font-medium text-center px-2">{product.name}</span>
        </div>
      );
  }
};
