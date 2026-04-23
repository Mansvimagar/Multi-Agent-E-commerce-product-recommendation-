cmake_minimum_required(VERSION 3.10)
project(recommendation_engine)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

add_executable(recommendation_engine
    src/main.cc
    src/recommendation_engine.cc
    src/trie_search.cc
    src/ranking_engine.cc
    src/cache_manager.cc
)

include_directories(include)