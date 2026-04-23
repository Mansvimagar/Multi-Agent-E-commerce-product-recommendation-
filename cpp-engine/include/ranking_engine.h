#pragma once

#include <vector>
#include <queue>
#include <memory>
#include <string>

// Min-Heap structure for efficient ranking
struct ProductRank {
    std::string productId;
    std::string productName;
    float score;
    
    bool operator>(const ProductRank& other) const {
        return score > other.score;
    }
};

// Ranking engine using Min-Heap
class RankingEngine {
public:
    RankingEngine();
    ~RankingEngine();

    // Get top K products using Min-Heap
    // Time complexity: O(n log k) where n is total products, k is top K
    std::vector<ProductRank> getTopK(
        const std::vector<ProductRank>& products,
        int k
    );

    // Add product to ranking
    void addProduct(const ProductRank& product);

    // Update product score
    void updateScore(const std::string& productId, float newScore);

    // Clear rankings
    void clear();

private:
    std::priority_queue<ProductRank, std::vector<ProductRank>, std::greater<ProductRank>> minHeap;
};
