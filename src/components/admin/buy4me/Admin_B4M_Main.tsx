import { useState } from 'react';
import { mockAdminOrders } from '../mockData';
import { Card } from '../../ui/card';
import { Button } from '../../ui/button';
import { 
  ShoppingCart, 
  CheckCircle2, 
  DollarSign, 
  AlertCircle,
  Clock,
  TrendingUp,
  Package,
  Users,
  ArrowRight
} from 'lucide-react';

type Admin_B4M_MainProps = {
  onViewOrderDetails: (orderId: string) => void;
  onNavigate: (view: any) => void;
};

export function Admin_B4M_Main({ onViewOrderDetails, onNavigate }: Admin_B4M_MainProps) {
  const [orders] = useState(mockAdminOrders);

  const submittedOrders = orders.filter(o => o.status === 'submitted' && !o.specialStatus);
  const pendingPaymentOrders = orders.filter(o => o.status === 'invoice_generated' && !o.specialStatus);
  const paidOrders = orders.filter(o => o.status === 'paid' && !o.specialStatus);
  const procuredOrders = orders.filter(o => o.status === 'procured' || o.status === 'received' || o.status === 'shipped');
  const specialOrders = orders.filter(o => o.specialStatus !== undefined);
  const totalRevenue = orders
    .filter(o => o.status !== 'cancelled' && o.invoiceAmount)
    .reduce((sum, o) => sum + (o.invoiceAmount || 0), 0);

  // Today's data
  const today = new Date().toISOString().split('T')[0];
  const todayOrders = orders.filter(o => o.submitDate?.startsWith(today));
  
  // This week's data
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);
  const weekOrders = orders.filter(o => new Date(o.submitDate) >= weekAgo);

  const stats = [
    {
      label: 'Pending Review',
      value: submittedOrders.length,
      icon: AlertCircle,
      color: 'yellow',
      bgColor: 'bg-yellow-50',
      iconColor: 'text-yellow-600',
      borderColor: 'border-yellow-200',
      trend: '+' + todayOrders.filter(o => o.status === 'submitted').length + ' today',
      action: () => onNavigate('b4m-submitted')
    },
    {
      label: 'Pending Payment',
      value: pendingPaymentOrders.length,
      icon: Clock,
      color: 'orange',
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-600',
      borderColor: 'border-orange-200',
      trend: 'Waiting for customer payment',
      action: () => onNavigate('b4m-pending-payment')
    },
    {
      label: 'Pending Procurement',
      value: paidOrders.length,
      icon: ShoppingCart,
      color: 'cyan',
      bgColor: 'bg-cyan-50',
      iconColor: 'text-cyan-600',
      borderColor: 'border-cyan-200',
      trend: 'Needs immediate attention',
      action: () => onNavigate('b4m-paid')
    },
    {
      label: 'Procured',
      value: procuredOrders.length,
      icon: CheckCircle2,
      color: 'green',
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600',
      borderColor: 'border-green-200',
      trend: '+' + weekOrders.filter(o => o.status === 'procured').length + ' this week',
      action: () => onNavigate('b4m-procured')
    },
    {
      label: 'Special Orders',
      value: specialOrders.length,
      icon: AlertCircle,
      color: 'red',
      bgColor: 'bg-red-50',
      iconColor: 'text-red-600',
      borderColor: 'border-red-200',
      trend: 'Needs special handling',
      action: () => onNavigate('b4m-special')
    },
    {
      label: 'Total Revenue',
      value: '$' + totalRevenue.toFixed(2),
      icon: DollarSign,
      color: 'purple',
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600',
      borderColor: 'border-purple-200',
      trend: 'Accumulated revenue',
      action: () => onNavigate('billing')
    },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-gray-900 mb-1">Buy4Me Management Center</h1>
        <p className="text-sm text-gray-600">Order Procurement & Customer Management · {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
      </div>

      {/* Quick Statistics Cards - Compact 3-column layout */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((stat, index) => (
          <Card 
            key={index}
            className={`p-4 border-l-4 ${stat.borderColor} hover:shadow-md transition-all cursor-pointer`}
            onClick={stat.action}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <div className={`size-8 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
                    <stat.icon className={`size-4 ${stat.iconColor}`} />
                  </div>
                  <span className="text-xs text-gray-600">{stat.label}</span>
                </div>
                <p className={`text-2xl text-gray-900 mb-1`}>{stat.value}</p>
                <p className="text-xs text-gray-500">{stat.trend}</p>
              </div>
              <ArrowRight className="size-4 text-gray-400 mt-2" />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}