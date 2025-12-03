import { useState } from 'react';
import { User } from '../App';
import { Sidebar } from './Sidebar';
import { MobileHeader } from './MobileHeader';
import { CustomerCenter_Home } from './CustomerCenter_Home';
import { CustomerCenter_OrderDetails } from './CustomerCenter_OrderDetails';
import { CustomerCenter_Settings } from './CustomerCenter_Settings';
import { ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';

type CustomerPortalProps = {
  user: User;
  onNavigate: (view: 'homepage') => void;
  onLogout: () => void;
};

export function CustomerPortal({ user, onNavigate, onLogout }: CustomerPortalProps) {
  const [currentView, setCurrentView] = useState<'home' | 'orderDetails' | 'settings'>('home');
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleViewOrderDetails = (orderId: string) => {
    setSelectedOrderId(orderId);
    setCurrentView('orderDetails');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSelectedOrderId(null);
  };

  const handleNavigateInternal = (view: 'home' | 'settings') => {
    setCurrentView(view);
    setIsMobileMenuOpen(false);
    if (view === 'home') {
      setSelectedOrderId(null);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar currentView={currentView} onNavigate={handleNavigateInternal} />
      </div>
      
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
      
      {/* Mobile Sidebar */}
      <div
        className={`lg:hidden fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <Sidebar currentView={currentView} onNavigate={handleNavigateInternal} />
      </div>
      
      <main className="flex-1 overflow-auto flex flex-col">
        {/* Mobile Header */}
        <div className="lg:hidden">
          <MobileHeader
            currentView={currentView}
            onMenuClick={() => setIsMobileMenuOpen(true)}
          />
        </div>

        {/* Back to Homepage Button */}
        <div className="hidden lg:block bg-white border-b border-gray-200 px-8 py-4">
          <Button
            variant="ghost"
            onClick={() => onNavigate('homepage')}
            className="-ml-2"
          >
            <ArrowLeft className="size-4 mr-2" />
            Back to Homepage
          </Button>
        </div>
        
        {currentView === 'home' && (
          <CustomerCenter_Home onViewOrderDetails={handleViewOrderDetails} />
        )}
        {currentView === 'orderDetails' && selectedOrderId && (
          <CustomerCenter_OrderDetails
            orderId={selectedOrderId}
            onBack={handleBackToHome}
          />
        )}
        {currentView === 'settings' && <CustomerCenter_Settings />}
      </main>
    </div>
  );
}
