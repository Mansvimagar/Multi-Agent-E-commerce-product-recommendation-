import { Injectable } from '@nestjs/common';

@Injectable()
export class RecommendationService {
  // Service for coordinating with C++ recommendation engine
  // Will implement gRPC client to communicate with C++ Drogon service

  async getRecommendationsForUser(userId: string) {
    // Call C++ engine via gRPC
    // Implement LRU cache for top 10 recommendations
    return [];
  }

  async calculateCosineSimilarity(vector1: number[], vector2: number[]): Promise<number> {
    // Calculate cosine similarity between two product vectors
    const dotProduct = vector1.reduce((sum, val, idx) => sum + val * vector2[idx], 0);
    const magnitude1 = Math.sqrt(vector1.reduce((sum, val) => sum + val * val, 0));
    const magnitude2 = Math.sqrt(vector2.reduce((sum, val) => sum + val * val, 0));
    return dotProduct / (magnitude1 * magnitude2);
  }
}
