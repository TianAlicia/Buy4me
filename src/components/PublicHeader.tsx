import { User } from '../App';
import { Button } from './ui/button';
import { Menu, X, User as UserIcon, LogOut, Shield } from 'lucide-react';
import { useState } from 'react';
import logoImage from 'figma:asset/a3c9a6e62f14080ce092f9b6fd7e59f84d7db42f.png';

type PublicHeaderProps = {
  user: User;
  onNavigate: (view: 'homepage' | 'help' | 'login' | 'signup' | 'customer-portal' | 'admin-login') => void;
  onLogout: () => void;
};

export function PublicHeader({ user, onNavigate, onLogout }: PublicHeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => {
              onNavigate('homepage');
              setIsMobileMenuOpen(false);
            }}
            className="flex items-center hover:opacity-80 transition-opacity"
          >
            <img src={logoImage} alt="Buy4Me" className="h-12 w-auto" />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <button
              onClick={() => onNavigate('homepage')}
              className="text-gray-700 hover:text-cyan-500 transition-colors"
            >
              Home
            </button>
            <button
              onClick={() => onNavigate('help')}
              className="text-gray-700 hover:text-cyan-500 transition-colors"
            >
              Help & Info
            </button>
          </nav>

          {/* Desktop User Menu */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                <Button
                  variant="ghost"
                  onClick={() => onNavigate('customer-portal')}
                  className="flex items-center gap-2"
                >
                  <UserIcon className="size-4" />
                  <span>{user.name}</span>
                </Button>
                <Button
                  variant="outline"
                  onClick={onLogout}
                  className="flex items-center gap-2"
                >
                  <LogOut className="size-4" />
                  <span>Logout</span>
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" onClick={() => onNavigate('login')}>
                  Login
                </Button>
                <Button onClick={() => onNavigate('signup')}>
                  Sign Up
                </Button>
              </>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onNavigate('admin-login')}
              className="text-gray-500 hover:text-gray-700"
              title="Admin Login"
            >
              <Shield className="size-4" />
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="size-6" />
            ) : (
              <Menu className="size-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col gap-3">
              <button
                onClick={() => {
                  onNavigate('homepage');
                  setIsMobileMenuOpen(false);
                }}
                className="text-left px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg"
              >
                Home
              </button>
              <button
                onClick={() => {
                  onNavigate('help');
                  setIsMobileMenuOpen(false);
                }}
                className="text-left px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg"
              >
                Help & Info
              </button>
              
              {user ? (
                <>
                  <button
                    onClick={() => {
                      onNavigate('customer-portal');
                      setIsMobileMenuOpen(false);
                    }}
                    className="text-left px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg flex items-center gap-2"
                  >
                    <UserIcon className="size-4" />
                    <span>{user.name}</span>
                  </button>
                  <button
                    onClick={() => {
                      onLogout();
                      setIsMobileMenuOpen(false);
                    }}
                    className="text-left px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg flex items-center gap-2"
                  >
                    <LogOut className="size-4" />
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => {
                      onNavigate('login');
                      setIsMobileMenuOpen(false);
                    }}
                    className="text-left px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => {
                      onNavigate('signup');
                      setIsMobileMenuOpen(false);
                    }}
                    className="text-left px-4 py-2 bg-cyan-500 text-white hover:bg-cyan-600 rounded-lg"
                  >
                    Sign Up
                  </button>
                </>
              )}
              
              <div className="border-t border-gray-200 pt-3 mt-3">
                <button
                  onClick={() => {
                    onNavigate('admin-login');
                    setIsMobileMenuOpen(false);
                  }}
                  className="text-left px-4 py-2 text-gray-500 hover:bg-gray-50 rounded-lg flex items-center gap-2 w-full"
                >
                  <Shield className="size-4" />
                  <span>Admin Login</span>
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}