export type CategoryId =
  | 'all'
  | 'mens-fashion'
  | 'womens-fashion'
  | 'kids-fashion'
  | 'mobiles-accessories'
  | 'electronics'
  | 'home-kitchen'
  | 'beauty-personal-care'
  | 'sports-fitness'
  | 'more-categories';

export interface CategoryItem {
  id: Exclude<CategoryId, 'all'>;
  name: string;
  iconName:
    | 'shirt'
    | 'dress'
    | 'baby'
    | 'smartphone'
    | 'monitor'
    | 'sofa'
    | 'bottle'
    | 'ball'
    | 'grid';
}

export interface Product {
  id: string;
  name: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  price: number;
  mrp: number;
  discountPercent: number;
  image?: string;
  svgType?:
    | 'kids-hoodie'
    | 'kurta-set'
    | 'earbuds'
    | 'kettle'
    | 'skincare'
    | 'backpack'
    | 'sunglasses';
  isTopProduct?: boolean;
  rating: number;
  reviewCount: number;
  variants: string[];
  description: string;
  highlights: string[];
}

export interface CartItem {
  product: Product;
  variant: string;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  address: string;
  pincode: string;
  paymentMethod: 'COD' | 'UPI' | 'Card';
  items: CartItem[];
  total: number;
  status: 'Confirmed' | 'Packed' | 'In Transit' | 'Delivered';
}

export interface UserSession {
  name: string;
  email: string;
  phone: string;
}

export type ActiveView = 'home' | 'offers' | 'about' | 'contact' | 'catalog';
