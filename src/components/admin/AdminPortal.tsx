import { useState } from 'react';
import { AdminUser } from '../../App';
import { AdminSidebar } from './AdminSidebar';
import { AdminMobileHeader } from './AdminMobileHeader';

// Warehouse Admin Views
import { Admin_WH_Main } from './warehouse/Admin_WH_Main';
import { Admin_WH_OrderList } from './warehouse/Admin_WH_OrderList';
import { Admin_WH_OrderDetails } from './warehouse/Admin_WH_OrderDetails';
import { Admin_WH_ShippedParcels } from './warehouse/Admin_WH_ShippedParcels';

// Buy4Me Admin Views
import { Admin_B4M_Main } from './buy4me/Admin_B4M_Main';
import { Admin_B4M_OrderList } from './buy4me/Admin_B4M_OrderList';
import { Admin_B4M_OrderDetails } from './buy4me/Admin_B4M_OrderDetails';
import { Admin_B4M_Arrived } from './buy4me/Admin_B4M_Arrived';
import { Admin_B4M_Shipping } from './buy4me/Admin_B4M_Shipping';
import { Admin_B4M_Delivered } from './buy4me/Admin_B4M_Delivered';

// Customer Management Views
import { Admin_CustomerList } from './customer/Admin_CustomerList';
import { Admin_CustomerAccount } from './customer/Admin_CustomerAccount';
import { Admin_CustomerHistory } from './customer/Admin_CustomerHistory';
import { Admin_BillingRecords } from './customer/Admin_BillingRecords';

type WarehouseView = 
  | 'wh-main'
  | 'wh-pending'
  | 'wh-received'
  | 'wh-shipped'
  | 'wh-cancelled'
  | 'wh-order-details';

type Buy4MeView = 
  | 'b4m-main'
  | 'b4m-all-orders'        // All Orders
  | 'b4m-submitted'
  | 'b4m-pending-payment'
  | 'b4m-paid'
  | 'b4m-procured'
  | 'b4m-special'
  | 'b4m-order-details'
  | 'customers'
  | 'customer-account'
  | 'customer-history'
  | 'billing'
  | 'b4m-arrived'        // Parcels Arrived at Warehouse
  | 'b4m-shipping'       // Shipping Parcels
  | 'b4m-delivered';     // Delivered Parcels

type AdminView = WarehouseView | Buy4MeView;

type AdminPortalProps = {
  adminUser: AdminUser;
  onLogout: () => void;
};

export function AdminPortal({ adminUser, onLogout }: AdminPortalProps) {
  const [currentView, setCurrentView] = useState<AdminView>(
    adminUser.role === 'warehouse' ? 'wh-main' : 'b4m-main'
  );
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavigate = (view: AdminView) => {
    setCurrentView(view);
    setIsMobileMenuOpen(false);
    setSelectedOrderId(null);
    setSelectedCustomerId(null);
  };

  const handleViewOrderDetails = (orderId: string) => {
    setSelectedOrderId(orderId);
    if (adminUser.role === 'warehouse') {
      setCurrentView('wh-order-details');
    } else {
      setCurrentView('b4m-order-details');
    }
  };

  const handleViewCustomerAccount = (customerId: string) => {
    setSelectedCustomerId(customerId);
    setCurrentView('customer-account');
  };

  const handleViewCustomerHistory = (customerId: string) => {
    setSelectedCustomerId(customerId);
    setCurrentView('customer-history');
  };

  const handleBackFromOrderDetails = () => {
    if (adminUser.role === 'warehouse') {
      setCurrentView('wh-main');
    } else {
      setCurrentView('b4m-main');
    }
    setSelectedOrderId(null);
  };

  const handleBackFromCustomer = () => {
    setCurrentView('customers');
    setSelectedCustomerId(null);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <AdminSidebar
          adminUser={adminUser}
          currentView={currentView}
          onNavigate={handleNavigate}
          onLogout={onLogout}
        />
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
        <AdminSidebar
          adminUser={adminUser}
          currentView={currentView}
          onNavigate={handleNavigate}
          onLogout={onLogout}
        />
      </div>

      <main className="flex-1 overflow-auto flex flex-col">
        {/* Mobile Header */}
        <div className="lg:hidden">
          <AdminMobileHeader
            adminUser={adminUser}
            onMenuClick={() => setIsMobileMenuOpen(true)}
          />
        </div>

        {/* Warehouse Admin Views */}
        {adminUser.role === 'warehouse' && (
          <>
            {currentView === 'wh-main' && (
              <Admin_WH_Main 
                onViewOrderDetails={handleViewOrderDetails}
                onNavigate={handleNavigate}
              />
            )}
            {currentView === 'wh-pending' && (
              <Admin_WH_OrderList
                status="pending"
                onViewOrderDetails={handleViewOrderDetails}
              />
            )}
            {currentView === 'wh-received' && (
              <Admin_WH_OrderList
                status="received"
                onViewOrderDetails={handleViewOrderDetails}
              />
            )}
            {currentView === 'wh-shipped' && (
              <Admin_WH_ShippedParcels onViewOrderDetails={handleViewOrderDetails} />
            )}
            {currentView === 'wh-cancelled' && (
              <Admin_WH_OrderList
                status="cancelled"
                onViewOrderDetails={handleViewOrderDetails}
              />
            )}
            {currentView === 'wh-order-details' && selectedOrderId && (
              <Admin_WH_OrderDetails
                orderId={selectedOrderId}
                onBack={handleBackFromOrderDetails}
              />
            )}
          </>
        )}

        {/* Buy4Me Admin Views */}
        {adminUser.role === 'buy4me' && (
          <>
            {currentView === 'b4m-main' && (
              <Admin_B4M_Main 
                onViewOrderDetails={handleViewOrderDetails}
                onNavigate={handleNavigate}
              />
            )}
            {currentView === 'b4m-all-orders' && (
              <Admin_B4M_OrderList
                status="all"
                onViewOrderDetails={handleViewOrderDetails}
              />
            )}
            {currentView === 'b4m-submitted' && (
              <Admin_B4M_OrderList
                status="submitted"
                onViewOrderDetails={handleViewOrderDetails}
              />
            )}
            {currentView === 'b4m-pending-payment' && (
              <Admin_B4M_OrderList
                status="pending_payment"
                onViewOrderDetails={handleViewOrderDetails}
              />
            )}
            {currentView === 'b4m-paid' && (
              <Admin_B4M_OrderList
                status="paid"
                onViewOrderDetails={handleViewOrderDetails}
              />
            )}
            {currentView === 'b4m-procured' && (
              <Admin_B4M_OrderList
                status="procured"
                onViewOrderDetails={handleViewOrderDetails}
              />
            )}
            {currentView === 'b4m-special' && (
              <Admin_B4M_OrderList
                status="special"
                onViewOrderDetails={handleViewOrderDetails}
              />
            )}
            {currentView === 'b4m-order-details' && selectedOrderId && (
              <Admin_B4M_OrderDetails
                orderId={selectedOrderId}
                onBack={handleBackFromOrderDetails}
              />
            )}
            {currentView === 'customers' && (
              <Admin_CustomerList
                onViewAccount={handleViewCustomerAccount}
                onViewHistory={handleViewCustomerHistory}
              />
            )}
            {currentView === 'customer-account' && selectedCustomerId && (
              <Admin_CustomerAccount
                customerId={selectedCustomerId}
                onBack={handleBackFromCustomer}
              />
            )}
            {currentView === 'customer-history' && selectedCustomerId && (
              <Admin_CustomerHistory
                customerId={selectedCustomerId}
                onBack={handleBackFromCustomer}
                onViewOrderDetails={handleViewOrderDetails}
              />
            )}
            {currentView === 'billing' && (
              <Admin_BillingRecords />
            )}
            {currentView === 'b4m-arrived' && (
              <Admin_B4M_Arrived onViewOrderDetails={handleViewOrderDetails} />
            )}
            {currentView === 'b4m-shipping' && (
              <Admin_B4M_Shipping onViewOrderDetails={handleViewOrderDetails} />
            )}
            {currentView === 'b4m-delivered' && (
              <Admin_B4M_Delivered onViewOrderDetails={handleViewOrderDetails} />
            )}
          </>
        )}
      </main>
    </div>
  );
}