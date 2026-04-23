'use client';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-center mb-6">
          Multi-Agent Recommendation Portal
        </h1>
        <p className="text-center text-gray-600 mb-12 text-lg">
          High-performance e-commerce recommendation system
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* User Portal */}
          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition">
            <h2 className="text-2xl font-bold mb-4">👤 User Portal</h2>
            <p className="text-gray-600 mb-6">
              Browse personalized product recommendations and discover new items tailored just for you.
            </p>
            <a
              href="/user/login"
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Sign In as User
            </a>
          </div>

          {/* Owner Portal */}
          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition">
            <h2 className="text-2xl font-bold mb-4">🏪 Owner Portal</h2>
            <p className="text-gray-600 mb-6">
              Manage inventory, view real-time analytics, and create targeted offers for customer segments.
            </p>
            <a
              href="/owner/login"
              className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition"
            >
              Sign In as Owner
            </a>
          </div>
        </div>

        {/* Features Overview */}
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg p-6 shadow">
            <h3 className="font-bold text-lg mb-2">⚡ Sub-millisecond Recommendations</h3>
            <p className="text-gray-600 text-sm">
              Powered by C++ computation engine for instant personalized suggestions
            </p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow">
            <h3 className="font-bold text-lg mb-2">🔒 Secure Authentication</h3>
            <p className="text-gray-600 text-sm">
              JWT-based auth with Redis blacklist and RBAC controls
            </p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow">
            <h3 className="font-bold text-lg mb-2">📊 Real-time Analytics</h3>
            <p className="text-gray-600 text-sm">
              Live engagement tracking with privacy-masked owner insights
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
