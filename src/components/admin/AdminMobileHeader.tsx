import { AdminUser } from '../../App';
import { Menu } from 'lucide-react';
import { Button } from '../ui/button';

type AdminMobileHeaderProps = {
  adminUser: AdminUser;
  onMenuClick: () => void;
};

export function AdminMobileHeader({ adminUser, onMenuClick }: AdminMobileHeaderProps) {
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
      <div>
        <h1 className="text-blue-600">buy4me.az</h1>
        <p className="text-xs text-gray-500">
          {adminUser.role === 'warehouse' ? 'Warehouse Management' : 'Buy4Me Management'}
        </p>
      </div>
    </header>
  );
}
