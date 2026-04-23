#pragma once

#include <unordered_map>
#include <list>
#include <memory>
#include <string>
#include <vector>

// LRU Cache Node
template<typename T>
struct CacheNode {
    std::string key;
    T value;
    std::shared_ptr<CacheNode> prev;
    std::shared_ptr<CacheNode> next;
};

// LRU Cache Implementation for recommendations
template<typename T>
class LRUCache {
private:
    int capacity;
    std::unordered_map<std::string, std::shared_ptr<CacheNode<T>>> cache;
    std::shared_ptr<CacheNode<T>> head;  // Dummy head
    std::shared_ptr<CacheNode<T>> tail;  // Dummy tail

public:
    LRUCache(int capacity = 10) : capacity(capacity) {
        head = std::make_shared<CacheNode<T>>();
        tail = std::make_shared<CacheNode<T>>();
        head->next = tail;
        tail->prev = head;
    }

    // Get value from cache
    bool get(const std::string& key, T& value) {
        auto it = cache.find(key);
        if (it == cache.end()) {
            return false;
        }
        moveToHead(it->second);
        value = it->second->value;
        return true;
    }

    // Put value in cache
    void put(const std::string& key, const T& value) {
        auto it = cache.find(key);
        if (it != cache.end()) {
            it->second->value = value;
            moveToHead(it->second);
            return;
        }

        auto newNode = std::make_shared<CacheNode<T>>();
        newNode->key = key;
        newNode->value = value;
        cache[key] = newNode;
        addToHead(newNode);

        if (cache.size() > capacity) {
            removeTail();
        }
    }

private:
    void moveToHead(std::shared_ptr<CacheNode<T>> node) {
        removeNode(node);
        addToHead(node);
    }

    void removeNode(std::shared_ptr<CacheNode<T>> node) {
        node->prev->next = node->next;
        node->next->prev = node->prev;
    }

    void addToHead(std::shared_ptr<CacheNode<T>> node) {
        node->next = head->next;
        node->prev = head;
        head->next->prev = node;
        head->next = node;
    }

    void removeTail() {
        auto node = tail->prev;
        removeNode(node);
        cache.erase(node->key);
    }
};

// Cache manager for recommendation caching
class CacheManager {
public:
    CacheManager(int capacity = 10);
    ~CacheManager();

    // Get cached recommendations for user
    bool getRecommendations(
        const std::string& userId,
        std::vector<std::string>& recommendedProductIds
    );

    // Cache recommendations for user
    void cacheRecommendations(
        const std::string& userId,
        const std::vector<std::string>& recommendedProductIds
    );

    // Clear cache
    void clear();

private:
    LRUCache<std::vector<std::string>> cache;
};
