import { useState } from 'react';
import { OrderCard } from './OrderCard';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card } from './ui/card';
import { Search, Package, Clock, DollarSign, CheckCircle2 } from 'lucide-react';

type OrderStatus = 'submitted' | 'invoice_generated' | 'paid' | 'procured' | 'received' | 'shipped' | 'delivered' | 'cancelled';

type Order = {
  id: string;
  orderNumber: string;
  createTime: string;
  status: OrderStatus;
  productName: string;
  quantity: number;
  invoiceAmount?: number;
};

// Mock data
const mockOrders: Order[] = [
  {
    id: '1',
    orderNumber: 'B4M-20251120-001',
    createTime: '2025-11-20 10:30',
    status: 'submitted',
    productName: 'Zara Leather Jacket',
    quantity: 1
  },
  {
    id: '2',
    orderNumber: 'B4M-20251119-005',
    createTime: '2025-11-19 14:20',
    status: 'invoice_generated',
    productName: 'Zara Sneakers',
    quantity: 2,
    invoiceAmount: 156.50
  },
  {
    id: '3',
    orderNumber: 'B4M-20251118-012',
    createTime: '2025-11-18 09:15',
    status: 'paid',
    productName: 'Zara Dress',
    quantity: 1,
    invoiceAmount: 89.99
  },
  {
    id: '4',
    orderNumber: 'B4M-20251117-008',
    createTime: '2025-11-17 16:40',
    status: 'shipped',
    productName: 'Zara Coat',
    quantity: 1,
    invoiceAmount: 199.99
  },
  {
    id: '5',
    orderNumber: 'B4M-20251116-003',
    createTime: '2025-11-16 11:25',
    status: 'delivered',
    productName: 'Zara Ankle Boots',
    quantity: 1,
    invoiceAmount: 125.00
  }
];

const statusLabels: Record<OrderStatus, string> = {
  submitted: 'Pending Review',
  invoice_generated: 'Pending Payment',
  paid: 'Paid - Pending Shipment',
  procured: 'Procured',
  received: 'Received at Warehouse',
  shipped: 'Shipped',
  delivered: 'Delivered',
  cancelled: 'Cancelled'
};

type CustomerCenter_HomeProps = {
  onViewOrderDetails: (orderId: string) => void;
};

export function CustomerCenter_Home({ onViewOrderDetails }: CustomerCenter_HomeProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredOrders = mockOrders.filter(order => {
    const matchesSearch = order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.productName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const submittedCount = mockOrders.filter(o => o.status === 'submitted').length;
  const pendingPaymentCount = mockOrders.filter(o => o.status === 'invoice_generated').length;
  const paidCount = mockOrders.filter(o => o.status === 'paid' || o.status === 'procured').length;
  const shippedCount = mockOrders.filter(o => o.status === 'shipped').length;

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mb-6 lg:mb-8">
        <h1 className="text-gray-900 mb-2">Customer Center</h1>
        <p className="text-gray-600">Welcome back, here's an overview of all your orders</p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">Pending Review</p>
              <p className="text-gray-900">{submittedCount}</p>
            </div>
            <div className="size-10 bg-yellow-100 rounded-full flex items-center justify-center">
              <Clock className="size-5 text-yellow-600" />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">Pending Payment</p>
              <p className="text-gray-900">{pendingPaymentCount}</p>
            </div>
            <div className="size-10 bg-orange-100 rounded-full flex items-center justify-center">
              <DollarSign className="size-5 text-orange-600" />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">Pending Shipment</p>
              <p className="text-gray-900">{paidCount}</p>
            </div>
            <div className="size-10 bg-blue-100 rounded-full flex items-center justify-center">
              <Package className="size-5 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">In Transit</p>
              <p className="text-gray-900">{shippedCount}</p>
            </div>
            <div className="size-10 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle2 className="size-5 text-green-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-gray-400" />
          <Input
            type="text"
            placeholder="Search order number or product name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Order Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="submitted">Pending Review</SelectItem>
            <SelectItem value="invoice_generated">Pending Payment</SelectItem>
            <SelectItem value="paid">Paid - Pending Shipment</SelectItem>
            <SelectItem value="procured">Procured</SelectItem>
            <SelectItem value="received">Received at Warehouse</SelectItem>
            <SelectItem value="shipped">Shipped</SelectItem>
            <SelectItem value="delivered">Delivered</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <Card className="p-12 text-center">
          <Package className="size-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 mb-2">No orders</p>
          <p className="text-sm text-gray-400">No orders match your search or filter criteria</p>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              onViewDetails={() => onViewOrderDetails(order.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
