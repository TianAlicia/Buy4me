import { Package, Settings, User } from 'lucide-react';
import logoImage from 'figma:asset/a3c9a6e62f14080ce092f9b6fd7e59f84d7db42f.png';

type SidebarProps = {
  currentView: 'home' | 'orderDetails' | 'settings';
  onNavigate: (view: 'home' | 'settings') => void;
};

export function Sidebar({ currentView, onNavigate }: SidebarProps) {
  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-6 border-b border-gray-200 flex items-center justify-center">
        <img src={logoImage} alt="Buy4Me" className="h-16 w-auto" />
      </div>
      
      <nav className="flex-1 p-4">
        <button
          onClick={() => onNavigate('home')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
            currentView === 'home' || currentView === 'orderDetails'
              ? 'bg-cyan-50 text-cyan-600'
              : 'text-gray-700 hover:bg-gray-50'
          }`}
        >
          <Package className="size-5" />
          <span>Order List</span>
        </button>
        
        <button
          onClick={() => onNavigate('settings')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors mt-2 ${
            currentView === 'settings'
              ? 'bg-cyan-50 text-cyan-600'
              : 'text-gray-700 hover:bg-gray-50'
          }`}
        >
          <Settings className="size-5" />
          <span>Settings</span>
        </button>
      </nav>
      
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-3 px-4 py-3">
          <div className="size-10 rounded-full bg-cyan-100 flex items-center justify-center">
            <User className="size-5 text-cyan-600" />
          </div>
          <div>
            <p className="text-sm">Customer</p>
            <p className="text-xs text-gray-500">Customer Account</p>
          </div>
        </div>
      </div>
    </aside>
  );
}