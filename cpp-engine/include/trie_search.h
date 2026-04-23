#pragma once

#include <string>
#include <vector>
#include <unordered_map>
#include <memory>

// Trie node structure for prefix search
struct TrieNode {
    std::unordered_map<char, std::shared_ptr<TrieNode>> children;
    std::vector<std::string> products;  // Product IDs that match this prefix
    bool isEndOfWord = false;
};

// Trie data structure for O(m) prefix search
class TrieSearch {
public:
    TrieSearch();
    ~TrieSearch();

    // Insert product name with product ID
    void insert(const std::string& productName, const std::string& productId);

    // Search for products by prefix (returns product IDs)
    // Time complexity: O(m) where m is the prefix length
    std::vector<std::string> search(const std::string& prefix, int limit = 10);

    // Remove product
    void remove(const std::string& productName, const std::string& productId);

private:
    std::shared_ptr<TrieNode> root;
    
    void insertHelper(
        std::shared_ptr<TrieNode> node,
        const std::string& word,
        int index,
        const std::string& productId
    );

    void searchHelper(
        std::shared_ptr<TrieNode> node,
        std::vector<std::string>& results,
        int& count,
        int limit
    );
};
