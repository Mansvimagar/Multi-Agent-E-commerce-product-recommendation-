FROM ubuntu:22.04

# Install build dependencies (Ubuntu 22.04 package names)
RUN apt-get update && apt-get install -y \
    build-essential \
    cmake \
    git \
    curl \
    libssl-dev \
    uuid-dev \
    libjson-c-dev \
    libsqlite3-dev \
    libmariadb-dev \
    libmariadb-dev-compat \
    libpq-dev \
    libcurl4-openssl-dev \
    zlib1g-dev \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Clone and build Drogon framework from source
RUN git clone https://github.com/an-tao/drogon.git /tmp/drogon && \
    cd /tmp/drogon && \
    git checkout v1.9.2 && \
    mkdir -p build && cd build && \
    cmake .. -DCMAKE_BUILD_TYPE=Release \
              -DCMAKE_INSTALL_PREFIX=/usr/local \
              -DTRACY_ENABLE=OFF \
              -DBUILD_TESTING=OFF && \
    make -j$(nproc) && \
    make install && \
    cd / && rm -rf /tmp/drogon

# Update CMake to find Drogon
ENV CMAKE_PREFIX_PATH=/usr/local
ENV PKG_CONFIG_PATH=/usr/local/lib/pkgconfig

WORKDIR /app

# Copy source code
COPY . .

# Build with explicit Drogon path
RUN mkdir -p build && \
    cd build && \
    cmake .. -DCMAKE_BUILD_TYPE=Release \
             -DCMAKE_PREFIX_PATH=/usr/local \
             -Ddrogon_DIR=/usr/local/lib/cmake/drogon && \
    make -j$(nproc)

EXPOSE 50051

CMD ["./build/recommendation_engine"]
