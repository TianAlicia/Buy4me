import { useState, useEffect } from 'react';
import { mockCustomers, mockAdminOrders, Customer } from '../mockData';
import { Card } from '../../ui/card';
import { Button } from '../../ui/button';
import { Badge } from '../../ui/badge';
import { ArrowLeft, Package, Calendar, DollarSign } from 'lucide-react';

type Admin_CustomerHistoryProps = {
  customerId: string;
  onBack: () => void;
  onViewOrderDetails: (orderId: string) => void;
};

const statusColors: Record<string, string> = {
  'pending': 'bg-yellow-100 text-yellow-800 border-yellow-200',
  'procured': 'bg-blue-100 text-blue-800 border-blue-200',
  'received': 'bg-purple-100 text-purple-800 border-purple-200',
  'shipped': 'bg-green-100 text-green-800 border-green-200',
  'delivered': 'bg-gray-100 text-gray-800 border-gray-200',
  'cancelled': 'bg-red-100 text-red-800 border-red-200'
};

const statusText: Record<string, string> = {
  'pending': 'Pending Procurement',
  'procured': 'Procured',
  'received': 'Received',
  'shipped': 'Shipped',
  'delivered': 'Delivered',
  'cancelled': 'Cancelled'
};

export function Admin_CustomerHistory({ customerId, onBack, onViewOrderDetails }: Admin_CustomerHistoryProps) {
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [customerOrders, setCustomerOrders] = useState(mockAdminOrders);

  useEffect(() => {
    const foundCustomer = mockCustomers.find(c => c.id === customerId);
    if (foundCustomer) {
      setCustomer(foundCustomer);
      // Filter orders for this customer
      const orders = mockAdminOrders.filter(o => o.customerEmail === foundCustomer.email);
      setCustomerOrders(orders);
    }
  }, [customerId]);

  if (!customer) {
    return (
      <div className="p-8">
        <p className="text-gray-500">Customer not found</p>
      </div>
    );
  }

  const completedOrders = customerOrders.filter(o => o.status === 'delivered');
  const inProgressOrders = customerOrders.filter(o => 
    ['pending', 'procured', 'received', 'shipped'].includes(o.status)
  );
  const cancelledOrders = customerOrders.filter(o => o.status === 'cancelled');

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <Button onClick={onBack} variant="ghost" className="mb-4 sm:mb-6 -ml-2">
        <ArrowLeft className="size-4 mr-2" />
        Back to Customer List
      </Button>

      <div className="mb-6 sm:mb-8">
        <h1 className="text-gray-900 mb-2">{customer.name} - Order History</h1>
        <p className="text-gray-600">{customer.email}</p>
      </div>

      {/* Statistics */}
      <div className="grid sm:grid-cols-4 gap-4 sm:gap-6 mb-6">
        <Card className="p-4 sm:p-6">
          <p className="text-gray-600 text-sm mb-1">Total Orders</p>
          <p className="text-gray-900">{customerOrders.length}</p>
        </Card>
        <Card className="p-4 sm:p-6">
          <p className="text-gray-600 text-sm mb-1">In Progress</p>
          <p className="text-gray-900">{inProgressOrders.length}</p>
        </Card>
        <Card className="p-4 sm:p-6">
          <p className="text-gray-600 text-sm mb-1">Completed</p>
          <p className="text-gray-900">{completedOrders.length}</p>
        </Card>
        <Card className="p-4 sm:p-6">
          <p className="text-gray-600 text-sm mb-1">Total Spent</p>
          <p className="text-gray-900">${customer.totalSpent.toFixed(2)}</p>
        </Card>
      </div>

      {/* Orders List */}
      {customerOrders.length === 0 ? (
        <Card className="p-12 text-center">
          <Package className="size-12 mx-auto mb-3 text-gray-300" />
          <p className="text-gray-500">This customer has no orders yet</p>
        </Card>
      ) : (
        <div className="grid gap-4">
          {customerOrders.map((order) => (
            <Card key={order.id} className="p-4 sm:p-6 hover:shadow-md transition-shadow">
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-3 flex-wrap">
                    <h3 className="text-gray-900">{order.orderNumber}</h3>
                    <Badge className={statusColors[order.status]}>
                      {statusText[order.status]}
                    </Badge>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar className="size-4 flex-shrink-0" />
                      <span>Order: {order.createTime}</span>
                    </div>

                    <div className="flex items-center gap-2 text-gray-600">
                      <DollarSign className="size-4 flex-shrink-0" />
                      <span>${order.paymentAmount.toFixed(2)}</span>
                    </div>

                    <div className="text-gray-600 break-all">
                      <span className="text-gray-900">Product:</span> {order.productName}
                    </div>

                    <div className="text-gray-600">
                      <span className="text-gray-900">Quantity:</span> {order.quantity}
                    </div>

                    {order.procuredDate && (
                      <div className="text-gray-600">
                        <span className="text-gray-900">Procured:</span> {order.procuredDate}
                      </div>
                    )}

                    {order.shippedDate && (
                      <div className="text-gray-600">
                        <span className="text-gray-900">Shipped:</span> {order.shippedDate}
                      </div>
                    )}
                  </div>
                </div>

                <Button
                  onClick={() => onViewOrderDetails(order.id)}
                  variant="outline"
                  className="w-full sm:w-auto"
                >
                  View Details
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
