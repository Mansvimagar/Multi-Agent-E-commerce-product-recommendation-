// Shared types for frontend and backend
export type UserRole = 'USER' | 'OWNER';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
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
  vector?: number[];
}

export interface Recommendation {
  productId: string;
  score: number;
  reason: string;
}

export interface AnalyticsStats {
  totalViews: number;
  totalClicks: number;
  likesToCartRatio: number;
  brandPopularity: Record<string, number>;
}
