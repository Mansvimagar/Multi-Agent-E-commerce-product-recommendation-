#include "cache_manager.h"

CacheManager::CacheManager(int capacity) : cache(capacity) {}

CacheManager::~CacheManager() = default;

bool CacheManager::getRecommendations(
    const std::string& userId,
    std::vector<std::string>& recommendedProductIds
) {
    return cache.get(userId, recommendedProductIds);
}

void CacheManager::cacheRecommendations(
    const std::string& userId,
    const std::vector<std::string>& recommendedProductIds
) {
    cache.put(userId, recommendedProductIds);
}

void CacheManager::clear() {
    // Implementation for clearing cache
}
