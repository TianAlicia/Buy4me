import { Menu } from 'lucide-react';
import { Button } from './ui/button';
import logoImage from 'figma:asset/a3c9a6e62f14080ce092f9b6fd7e59f84d7db42f.png';

type MobileHeaderProps = {
  currentView: 'home' | 'orderDetails' | 'settings';
  onMenuClick: () => void;
};

const viewTitles = {
  home: 'Order List',
  orderDetails: 'Order Details',
  settings: 'Settings'
};

export function MobileHeader({ currentView, onMenuClick }: MobileHeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-3 sticky top-0 z-30">
      <Button
        variant="ghost"
        size="sm"
        onClick={onMenuClick}
        className="p-2"
      >
        <Menu className="size-5" />
      </Button>
      <div className="flex items-center gap-3 flex-1">
        <img src={logoImage} alt="Buy4Me" className="h-10 w-auto" />
        <div className="border-l border-gray-300 pl-3">
          <p className="text-sm text-gray-900">{viewTitles[currentView]}</p>
        </div>
      </div>
    </header>
  );
}