import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './hooks/useAuth';
import { initSocket } from './services/socket';

// Components
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

// Pages
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Auctions from './pages/Auctions';
import Marketplace from './pages/Marketplace';
import Analytics from './pages/Analytics';
import Wallet from './pages/Wallet';

// Styles
import './styles/global.css';

const AppContent = () => {
  const { isAuthenticated, loading } = useAuth();
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  React.useEffect(() => {
    if (isAuthenticated) {
      initSocket();
    }
  }, [isAuthenticated]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-dark via-darker to-dark flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-text-secondary">Initializing GridChain...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {isAuthenticated && (
        <>
          <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
          <Sidebar isOpen={sidebarOpen} toggleSidebar={() => setSidebarOpen(false)} />
          <div className="pt-16 lg:ml-64">
            <Routes>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/auctions" element={<Auctions />} />
              <Route path="/marketplace" element={<Marketplace />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/wallet" element={<Wallet />} />
              <Route path="*" element={<Navigate to="/dashboard" />} />
            </Routes>
          </div>
        </>
      )}

      {!isAuthenticated && (
        <Routes>
          <Route path="/login" element={<Home isLogin={true} />} />
          <Route path="/register" element={<Home isLogin={false} />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      )}
    </>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}

export default App;
