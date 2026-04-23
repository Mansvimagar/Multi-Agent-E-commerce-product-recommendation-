import React from 'react';

/**
 * Main Layout Component
 * Provides consistent structure for both User and Owner portals
 */
export const MainLayout: React.FC<{
  children: React.ReactNode;
  role: 'USER' | 'OWNER';
}> = ({ children, role }) => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header - TODO: Implement navigation */}
      <header className="bg-white shadow">
        <nav className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold">MERS Portal</h1>
            {/* Navigation links - to be implemented */}
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8">
        {children}
      </main>

      {/* Footer - TODO: Implement */}
      <footer className="bg-gray-800 text-white py-4">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2024 Multi-Agent Recommendation System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};
