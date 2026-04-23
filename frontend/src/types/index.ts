export interface User {
  id: string;
  email: string;
  name: string;
  role: 'USER' | 'OWNER';
  createdAt: Date;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  brand: string;
  category: string;
  stock: number;
  images: string[];
  rating: number;
  reviews: Review[];
  vector?: number[];
}

export interface Review {
  id: string;
  userId: string;
  productId: string;
  rating: number;
  comment: string;
  createdAt: Date;
}

export interface Cart {
  id: string;
  userId: string;
  items: CartItem[];
  totalPrice: number;
}

export interface CartItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  addedAt: Date;
}

export interface Recommendation {
  id: string;
  productId: string;
  product: Product;
  score: number;
  reason: string;
}

export interface AnalyticsData {
  totalViews: number;
  totalClicks: number;
  likesToCartRatio: number;
  brandPopularity: Record<string, number>;
  topProducts: Product[];
  trendingSegments: string[];
}

export interface Offer {
  id: string;
  ownerId: string;
  title: string;
  description: string;
  discount: number;
  targetSegment: string;
  startDate: Date;
  endDate: Date;
  active: boolean;
}
