#include "recommendation_engine.h"
#include <cmath>
#include <algorithm>

class RecommendationEngineImpl : public RecommendationEngine {
private:
    std::vector<ProductVector> products;

public:
    void initialize(const std::vector<ProductVector>& prods) override {
        products = prods;
    }

    std::vector<Recommendation> getRecommendations(
        const std::string& userId,
        const std::vector<std::string>& viewedProductIds,
        const std::vector<std::string>& likedProductIds,
        int topK = 10
    ) override {
        std::vector<Recommendation> recommendations;
        // Implementation will calculate recommendations based on cosine similarity
        return recommendations;
    }

    float cosineSimilarity(
        const std::vector<float>& vec1,
        const std::vector<float>& vec2
    ) override {
        if (vec1.size() != vec2.size()) return 0.0f;
        
        float dotProduct = 0.0f;
        float magnitude1 = 0.0f;
        float magnitude2 = 0.0f;

        for (size_t i = 0; i < vec1.size(); ++i) {
            dotProduct += vec1[i] * vec2[i];
            magnitude1 += vec1[i] * vec1[i];
            magnitude2 += vec2[i] * vec2[i];
        }

        magnitude1 = std::sqrt(magnitude1);
        magnitude2 = std::sqrt(magnitude2);

        if (magnitude1 == 0 || magnitude2 == 0) return 0.0f;
        return dotProduct / (magnitude1 * magnitude2);
    }

    void updateProductVector(const ProductVector& product) override {
        // Update or add product vector
    }
};
