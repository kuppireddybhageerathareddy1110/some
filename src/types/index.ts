export type Module =
  | 'menu'
  | 'bakery'
  | 'beverages'
  | 'pantry'
  | 'bookstall'
  | 'coupons'
  | 'bill'
  | 'analytics';

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description?: string;
  badge?: string;
  rating?: number;
  availability: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'processing' | 'delivered';
  createdAt: Date;
  orderNumber: string;
}

export interface Analytics {
  revenue: number;
  ordersDaily: number;
  topProducts: Product[];
  recentOrders: Order[];
}

export interface Coupon {
  id: string;
  code: string;
  discount: number;
  title: string;
  terms: string;
  expiry: Date;
}
