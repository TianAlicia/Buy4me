import { AdminUser } from '../../App';
import { 
  LayoutDashboard, 
  Package, 
  PackageCheck, 
  Truck, 
  XCircle,
  ShoppingCart,
  CheckCircle2,
  Users,
  Receipt,
  LogOut,
  Shield,
  Clock,
  DollarSign,
  PackageOpen,
  TruckIcon,
  CheckCheck
} from 'lucide-react';
import { Button } from '../ui/button';
import logoImage from 'figma:asset/a3c9a6e62f14080ce092f9b6fd7e59f84d7db42f.png';

type AdminSidebarProps = {
  adminUser: AdminUser;
  currentView: string;
  onNavigate: (view: any) => void;
  onLogout: () => void;
};

export function AdminSidebar({ adminUser, currentView, onNavigate, onLogout }: AdminSidebarProps) {
  const isWarehouse = adminUser.role === 'warehouse';

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col h-full">
      <div className="p-6 border-b border-gray-200 flex flex-col items-center">
        <img src={logoImage} alt="Buy4Me" className="h-16 w-auto mb-2" />
        <p className="text-gray-500 text-sm">Admin Panel</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {/* Warehouse Admin Menu */}
        {isWarehouse && (
          <nav className="space-y-1">
            <button
              onClick={() => onNavigate('wh-main')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                currentView === 'wh-main'
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <LayoutDashboard className="size-5" />
              <span>Dashboard</span>
            </button>

            <button
              onClick={() => onNavigate('wh-pending')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                currentView === 'wh-pending'
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Package className="size-5" />
              <span>Pending Receipt</span>
            </button>

            <button
              onClick={() => onNavigate('wh-received')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                currentView === 'wh-received'
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <PackageCheck className="size-5" />
              <span>Received/Packing</span>
            </button>

            <button
              onClick={() => onNavigate('wh-shipped')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                currentView === 'wh-shipped'
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Truck className="size-5" />
              <span>Shipped Orders</span>
            </button>

            <button
              onClick={() => onNavigate('wh-cancelled')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                currentView === 'wh-cancelled'
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <XCircle className="size-5" />
              <span>Cancelled/Rejected</span>
            </button>
          </nav>
        )}

        {/* Buy4Me Admin Menu */}
        {!isWarehouse && (
          <nav className="space-y-1">
            <button
              onClick={() => onNavigate('b4m-main')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                currentView === 'b4m-main'
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <LayoutDashboard className="size-5" />
              <span>Dashboard</span>
            </button>

            <div className="pt-4">
              <p className="px-4 text-xs text-gray-500 mb-2">Order Management</p>

              <button
                onClick={() => onNavigate('b4m-all-orders')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  currentView === 'b4m-all-orders'
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Package className="size-5" />
                <span>All Orders</span>
              </button>
              
              <button
                onClick={() => onNavigate('b4m-submitted')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  currentView === 'b4m-submitted'
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Clock className="size-5" />
                <span>Pending Review</span>
              </button>

              <button
                onClick={() => onNavigate('b4m-pending-payment')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  currentView === 'b4m-pending-payment'
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <DollarSign className="size-5" />
                <span>Pending Payment</span>
              </button>

              <button
                onClick={() => onNavigate('b4m-paid')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  currentView === 'b4m-paid'
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <ShoppingCart className="size-5" />
                <span>Pending Procurement</span>
              </button>

              <button
                onClick={() => onNavigate('b4m-procured')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  currentView === 'b4m-procured'
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <CheckCircle2 className="size-5" />
                <span>Procured Orders</span>
              </button>

              <button
                onClick={() => onNavigate('b4m-special')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  currentView === 'b4m-special'
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <XCircle className="size-5" />
                <span>Special Orders</span>
              </button>
            </div>

            <div className="pt-4">
              <p className="px-4 text-xs text-gray-500 mb-2">Parcel Management</p>
              
              <button
                onClick={() => onNavigate('b4m-arrived')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  currentView === 'b4m-arrived'
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <PackageOpen className="size-5" />
                <span>Arrived at Warehouse</span>
              </button>

              <button
                onClick={() => onNavigate('b4m-shipping')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  currentView === 'b4m-shipping'
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <TruckIcon className="size-5" />
                <span>Shipping Parcels</span>
              </button>

              <button
                onClick={() => onNavigate('b4m-delivered')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  currentView === 'b4m-delivered'
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <CheckCheck className="size-5" />
                <span>Delivered Parcels</span>
              </button>
            </div>

            <div className="pt-4">
              <p className="px-4 text-xs text-gray-500 mb-2">Customer Management</p>
              <button
                onClick={() => onNavigate('customers')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  currentView === 'customers' || 
                  currentView === 'customer-account' || 
                  currentView === 'customer-history'
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Users className="size-5" />
                <span>Customer List</span>
              </button>

              <button
                onClick={() => onNavigate('billing')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  currentView === 'billing'
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Receipt className="size-5" />
                <span>Financial Management</span>
              </button>
            </div>
          </nav>
        )}
      </div>

      <div className="p-4 border-t border-gray-200 space-y-2">
        <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-lg">
          <div className="size-10 rounded-full bg-blue-100 flex items-center justify-center">
            <Shield className="size-5 text-blue-600" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm truncate">{adminUser.name}</p>
            <p className="text-xs text-gray-500">
              {isWarehouse ? 'Warehouse Administrator' : 'Buy4Me Administrator'}
            </p>
          </div>
        </div>
        <Button
          variant="outline"
          onClick={onLogout}
          className="w-full"
        >
          <LogOut className="size-4 mr-2" />
          Logout
        </Button>
      </div>
    </aside>
  );
}