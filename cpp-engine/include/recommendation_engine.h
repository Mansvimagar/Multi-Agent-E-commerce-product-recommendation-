#pragma once

#include <vector>
#include <string>
#include <map>
#include <memory>

// Product vector structure for recommendation
struct ProductVector {
    std::string id;
    std::vector<float> vector;
    std::string name;
    float price;
    std::string brand;
    std::string category;
};

// Recommendation result
struct Recommendation {
    std::string productId;
    std::string productName;
    float similarityScore;
    std::string reason;
};

// Recommendation engine interface
class RecommendationEngine {
public:
    virtual ~RecommendationEngine() = default;

    // Initialize the engine with product vectors
    virtual void initialize(const std::vector<ProductVector>& products) = 0;

    // Get recommendations for a user based on their interaction history
    virtual std::vector<Recommendation> getRecommendations(
        const std::string& userId,
        const std::vector<std::string>& viewedProductIds,
        const std::vector<std::string>& likedProductIds,
        int topK = 10
    ) = 0;

    // Calculate cosine similarity between two vectors (sub-millisecond)
    virtual float cosineSimilarity(
        const std::vector<float>& vec1,
        const std::vector<float>& vec2
    ) = 0;

    // Update product vector
    virtual void updateProductVector(const ProductVector& product) = 0;
};
