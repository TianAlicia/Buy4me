import { useState } from 'react';
import { Frontend_Homepage } from './components/Frontend_Homepage';
import { Frontend_Auth } from './components/Frontend_Auth';
import { Frontend_SubmissionDetails } from './components/Frontend_SubmissionDetails';
import { Frontend_OrderSuccess } from './components/Frontend_OrderSuccess';
import { Frontend_Help } from './components/Frontend_Help';
import { CustomerPortal } from './components/CustomerPortal';
import { AdminPortal } from './components/admin/AdminPortal';
import { AdminLogin } from './components/admin/AdminLogin';

export type OrderFormData = {
  productLink: string;
  size?: string;
  color?: string;
  quantity: number;
  notes?: string;
  images?: string[];
  shippingAddress?: {
    name: string;
    phone: string;
    address: string;
  };
  deliveryCompany?: string;
  customerId?: string;
};

export type User = {
  id: string;
  email: string;
  name: string;
} | null;

export type AdminUser = {
  id: string;
  email: string;
  name: string;
  role: 'warehouse' | 'buy4me'; // 50 for warehouse, 100 for buy4me
} | null;

type View = 
  | 'homepage'
  | 'login'
  | 'signup'
  | 'submission'
  | 'success'
  | 'help'
  | 'customer-portal'
  | 'admin-login'
  | 'admin-portal';

function App() {
  const [currentView, setCurrentView] = useState<View>('homepage');
  const [user, setUser] = useState<User>(null);
  const [adminUser, setAdminUser] = useState<AdminUser>(null);
  const [orderFormData, setOrderFormData] = useState<OrderFormData>({
    productLink: '',
    quantity: 1
  });
  const [orderId, setOrderId] = useState<string | null>(null);

  const handleLogin = (email: string, name: string) => {
    setUser({
      id: Date.now().toString(),
      email,
      name
    });
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('homepage');
  };

  const handleAdminLogin = (email: string, name: string, role: 'warehouse' | 'buy4me') => {
    setAdminUser({
      id: Date.now().toString(),
      email,
      name,
      role
    });
    setCurrentView('admin-portal');
  };

  const handleAdminLogout = () => {
    setAdminUser(null);
    setCurrentView('homepage');
  };

  const handleStartOrder = (productLink: string) => {
    setOrderFormData({ ...orderFormData, productLink });
    if (user) {
      setCurrentView('submission');
    } else {
      setCurrentView('login');
    }
  };

  const handleSubmitOrderDetails = (data: OrderFormData) => {
    setOrderFormData(data);
    // Generate order ID and go directly to success page (no payment required)
    const newOrderId = `ORD-${Date.now()}`;
    setOrderId(newOrderId);
    setCurrentView('success');
  };

  const handleNavigate = (view: View) => {
    setCurrentView(view);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {currentView === 'homepage' && (
        <Frontend_Homepage
          user={user}
          onNavigate={handleNavigate}
          onStartOrder={handleStartOrder}
          onLogout={handleLogout}
        />
      )}
      {currentView === 'login' && (
        <Frontend_Auth
          mode="login"
          onNavigate={handleNavigate}
          onLogin={handleLogin}
          orderFormData={orderFormData}
        />
      )}
      {currentView === 'signup' && (
        <Frontend_Auth
          mode="signup"
          onNavigate={handleNavigate}
          onLogin={handleLogin}
          orderFormData={orderFormData}
        />
      )}
      {currentView === 'submission' && (
        <Frontend_SubmissionDetails
          user={user}
          initialData={orderFormData}
          onNavigate={handleNavigate}
          onSubmit={handleSubmitOrderDetails}
          onLogout={handleLogout}
        />
      )}
      {currentView === 'success' && (
        <Frontend_OrderSuccess
          user={user}
          orderId={orderId}
          orderData={orderFormData}
          onNavigate={handleNavigate}
          onLogout={handleLogout}
        />
      )}
      {currentView === 'help' && (
        <Frontend_Help
          user={user}
          onNavigate={handleNavigate}
          onLogout={handleLogout}
        />
      )}
      {currentView === 'customer-portal' && (
        <CustomerPortal
          user={user}
          onNavigate={handleNavigate}
          onLogout={handleLogout}
        />
      )}
      {currentView === 'admin-portal' && adminUser && (
        <AdminPortal
          adminUser={adminUser}
          onLogout={handleAdminLogout}
        />
      )}
      {currentView === 'admin-login' && (
        <AdminLogin
          onLogin={handleAdminLogin}
          onBack={() => setCurrentView('homepage')}
        />
      )}
    </div>
  );
}

export default App;