#include "ranking_engine.h"

RankingEngine::RankingEngine() = default;

RankingEngine::~RankingEngine() = default;

std::vector<ProductRank> RankingEngine::getTopK(
    const std::vector<ProductRank>& products,
    int k
) {
    std::vector<ProductRank> results;
    
    // Use min-heap to get top k elements
    // Time complexity: O(n log k)
    for (const auto& product : products) {
        if (results.size() < k) {
            results.push_back(product);
            std::push_heap(results.begin(), results.end(), std::greater<ProductRank>());
        } else if (product.score > results.front().score) {
            std::pop_heap(results.begin(), results.end(), std::greater<ProductRank>());
            results.pop_back();
            results.push_back(product);
            std::push_heap(results.begin(), results.end(), std::greater<ProductRank>());
        }
    }

    std::sort_heap(results.begin(), results.end(), std::greater<ProductRank>());
    return results;
}

void RankingEngine::addProduct(const ProductRank& product) {
    minHeap.push(product);
}

void RankingEngine::updateScore(const std::string& productId, float newScore) {
    // Implementation for updating score
}

void RankingEngine::clear() {
    while (!minHeap.empty()) {
        minHeap.pop();
    }
}
