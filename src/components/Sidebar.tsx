import React from 'react';
import {
  ChevronRight,
  LayoutGrid,
  Monitor,
  Shirt,
  Smartphone,
  Armchair,
} from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import { CategoryId, CategoryItem } from '../types';

interface SidebarProps {
  selectedCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
  onOpenOffers: () => void;
}

const CategoryIcon: React.FC<{ iconName: CategoryItem['iconName'] }> = ({
  iconName,
}) => {
  const cls = 'w-[17px] h-[17px] text-[#0F52BA] shrink-0';
  switch (iconName) {
    case 'shirt':
      return <Shirt className={cls} />;
    case 'dress':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="currentColor" aria-hidden="true">
          <path d="M9 3h6l1.2 4.2L19 19H5l2.8-11.8L9 3zm1.5 2-.6 2.5h4.2L13.5 5h-3z" />
        </svg>
      );
    case 'baby':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="currentColor" aria-hidden="true">
          <circle cx="7.5" cy="7.5" r="2.3" />
          <circle cx="16.5" cy="7.5" r="2.3" />
          <circle cx="12" cy="11.5" r="5" />
          <path d="M6.5 18.5c0-2.5 2.5-4 5.5-4s5.5 1.5 5.5 4v2h-11v-2z" />
        </svg>
      );
    case 'smartphone':
      return <Smartphone className={cls} />;
    case 'monitor':
      return <Monitor className={cls} />;
    case 'sofa':
      return <Armchair className={cls} />;
    case 'bottle':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="currentColor" aria-hidden="true">
          <path d="M10 2h4v2.5h-4V2zm-1 4.5C9 5.7 9.7 5 10.5 5h3c.8 0 1.5.7 1.5 1.5V9l1.5 2v9.5c0 .8-.7 1.5-1.5 1.5h-6c-.8 0-1.5-.7-1.5-1.5V11L9 9V6.5z" />
        </svg>
      );
    case 'ball':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <polygon points="12,7 16,10 14.5,15 9.5,15 8,10" fill="currentColor" />
          <path d="M12 3v4M20.5 9.5L16 10M17 19l-2.5-4M7 19l2.5-4M3.5 9.5L8 10" />
        </svg>
      );
    case 'grid':
      return <LayoutGrid className={cls} />;
  }
};

export const Sidebar: React.FC<SidebarProps> = ({
  selectedCategory,
  onSelectCategory,
  onOpenOffers,
}) => {
  return (
    <aside className="w-full lg:w-[228px] shrink-0 flex flex-col gap-3">
      {/* Categories Menu Card */}
      <nav
        aria-label="Product Categories"
        className="bg-white rounded-lg border border-slate-200/90 shadow-xs overflow-hidden"
      >
        <ul className="divide-y divide-slate-100">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <li key={cat.id}>
                <button
                  type="button"
                  onClick={() =>
                    onSelectCategory(isActive ? 'all' : cat.id)
                  }
                  className={`w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left text-[13px] transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#EEF5FF] text-[#0F52BA] font-bold'
                      : 'text-[#1E293B] hover:bg-slate-50 font-medium'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <CategoryIcon iconName={cat.iconName} />
                    <span className="truncate">{cat.name}</span>
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Big Shopping Sale Promo Banner */}
      <button
        type="button"
        onClick={onOpenOffers}
        aria-label="Big Shopping Sale - Save More, Shop More. View Offers"
        className="w-full rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600 bg-[#6D12AD]"
      >
        <img
          src="/assets/images/big_sale_promo.jpg"
          alt="Big Shopping Sale - Save More, Shop More"
          referrerPolicy="no-referrer"
          className="w-full h-auto block object-cover"
        />
      </button>
    </aside>
  );
};
