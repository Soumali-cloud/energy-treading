import React from 'react';
import { Menu, X, LogOut, Wallet } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const Navbar = ({ toggleSidebar }) => {
  const { user, logout, isAuthenticated } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-primary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleSidebar}
              className="lg:hidden p-2 text-primary hover:bg-primary/10 rounded-lg transition"
            >
              <Menu size={20} />
            </button>
            <h1 className="text-2xl font-bold text-gradient">⚡ GridChain</h1>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            {isAuthenticated && (
              <>
                <div className="hidden md:flex items-center gap-2 px-4 py-2 glass rounded-lg">
                  <Wallet size={18} className="text-primary" />
                  <span className="text-sm text-text-secondary">{user?.username}</span>
                </div>

                <button
                  onClick={logout}
                  className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 transition"
                >
                  <LogOut size={18} />
                  <span className="text-sm">Logout</span>
                </button>
              </>
            )}

            {/* Mobile Menu */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
            >
              {mobileMenuOpen ? (
                <X size={20} className="text-primary" />
              ) : (
                <Menu size={20} className="text-primary" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && isAuthenticated && (
          <div className="border-t border-primary/20 pb-4 md:hidden">
            <div className="py-2 px-2 space-y-2">
              <div className="px-4 py-2 glass rounded-lg">
                <p className="text-sm text-text-secondary">User: {user?.username}</p>
              </div>
              <button
                onClick={() => {
                  logout();
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 transition"
              >
                <LogOut size={18} />
                <span className="text-sm">Logout</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
