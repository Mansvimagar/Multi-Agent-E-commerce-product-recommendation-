#include "trie_search.h"
#include <algorithm>

TrieSearch::TrieSearch() {
    root = std::make_shared<TrieNode>();
}

TrieSearch::~TrieSearch() = default;

void TrieSearch::insert(const std::string& productName, const std::string& productId) {
    std::string lowerName = productName;
    std::transform(lowerName.begin(), lowerName.end(), lowerName.begin(), ::tolower);
    insertHelper(root, lowerName, 0, productId);
}

void TrieSearch::insertHelper(
    std::shared_ptr<TrieNode> node,
    const std::string& word,
    int index,
    const std::string& productId
) {
    if (index == word.length()) {
        node->isEndOfWord = true;
        node->products.push_back(productId);
        return;
    }

    char ch = word[index];
    if (!node->children[ch]) {
        node->children[ch] = std::make_shared<TrieNode>();
    }
    insertHelper(node->children[ch], word, index + 1, productId);
}

std::vector<std::string> TrieSearch::search(const std::string& prefix, int limit) {
    std::string lowerPrefix = prefix;
    std::transform(lowerPrefix.begin(), lowerPrefix.end(), lowerPrefix.begin(), ::tolower);
    
    std::shared_ptr<TrieNode> node = root;
    for (char ch : lowerPrefix) {
        if (!node->children[ch]) {
            return {};
        }
        node = node->children[ch];
    }

    std::vector<std::string> results;
    int count = 0;
    searchHelper(node, results, count, limit);
    return results;
}

void TrieSearch::searchHelper(
    std::shared_ptr<TrieNode> node,
    std::vector<std::string>& results,
    int& count,
    int limit
) {
    if (count >= limit) return;

    if (node->isEndOfWord) {
        for (const auto& productId : node->products) {
            if (count >= limit) return;
            results.push_back(productId);
            count++;
        }
    }

    for (auto& child : node->children) {
        searchHelper(child.second, results, count, limit);
    }
}

void TrieSearch::remove(const std::string& productName, const std::string& productId) {
    // Implementation for removal
}
