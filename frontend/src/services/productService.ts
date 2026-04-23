import { apiClient } from './apiClient';
import { Product, Recommendation } from '@/types';

export const productService = {
  async getProducts(page: number = 1, limit: number = 20): Promise<{
    data: Product[];
    total: number;
  }> {
    const response = await apiClient.instance.get('/products', {
      params: { page, limit },
    });
    return response.data;
  },

  async getProduct(id: string): Promise<Product> {
    const response = await apiClient.instance.get(`/products/${id}`);
    return response.data;
  },

  async searchProducts(query: string): Promise<Product[]> {
    const response = await apiClient.instance.get('/products/search', {
      params: { q: query },
    });
    return response.data;
  },

  async getRecommendations(): Promise<Recommendation[]> {
    const response = await apiClient.instance.get('/recommendations');
    return response.data;
  },

  async trackEvent(productId: string, eventType: 'view' | 'click' | 'cart_add'): Promise<void> {
    await apiClient.instance.post('/events', {
      productId,
      eventType,
      timestamp: new Date(),
    });
  },
};
