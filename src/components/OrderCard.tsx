import { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';
import { Textarea } from './ui/textarea';
import { Calendar, Package, DollarSign, ChevronRight, CreditCard, XCircle } from 'lucide-react';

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

type OrderCardProps = {
  order: Order;
  onViewDetails: () => void;
};

const statusColors: Record<OrderStatus, string> = {
  submitted: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  invoice_generated: 'bg-orange-100 text-orange-800 border-orange-200',
  paid: 'bg-blue-100 text-blue-800 border-blue-200',
  procured: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  received: 'bg-purple-100 text-purple-800 border-purple-200',
  shipped: 'bg-green-100 text-green-800 border-green-200',
  delivered: 'bg-gray-100 text-gray-800 border-gray-200',
  cancelled: 'bg-red-100 text-red-800 border-red-200'
};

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

export function OrderCard({ order, onViewDetails }: OrderCardProps) {
  const needsPayment = order.status === 'invoice_generated';
  const canCancel = order.status === 'submitted' || order.status === 'invoice_generated';

  // Cancel order dialog state
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
  const [cancelReason, setCancelReason] = useState('');

  // Handle cancel order
  const handleCancelOrder = () => {
    if (!cancelReason.trim()) {
      alert('Please enter cancellation reason');
      return;
    }

    console.log('Customer cancels order:', {
      orderId: order.id,
      orderNumber: order.orderNumber,
      reason: cancelReason,
      status: order.status
    });

    alert(`Order ${order.orderNumber} cancellation request submitted\nCancellation reason: ${cancelReason}\nAdministrator will process your request as soon as possible`);
    setCancelDialogOpen(false);
    setCancelReason('');
  };

  return (
    <>
      <Card className={`p-4 sm:p-6 hover:shadow-md transition-shadow ${needsPayment ? 'border-2 border-orange-200' : ''}`}>
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4 flex-wrap">
              <h3 className="text-gray-900 truncate">{order.orderNumber}</h3>
              <Badge className={statusColors[order.status]}>
                {statusLabels[order.status]}
              </Badge>
              {needsPayment && (
                <Badge className="bg-red-100 text-red-800 border-red-200">
                  Payment Required
                </Badge>
              )}
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              <div className="flex items-center gap-2 text-gray-600">
                <Calendar className="size-4 flex-shrink-0" />
                <span className="text-sm truncate">{order.createTime}</span>
              </div>
              
              <div className="flex items-center gap-2 text-gray-600">
                <Package className="size-4 flex-shrink-0" />
                <span className="text-sm truncate">{order.productName}</span>
              </div>
              
              {order.invoiceAmount && (
                <div className="flex items-center gap-2 text-gray-600">
                  <DollarSign className="size-4 flex-shrink-0" />
                  <span className="text-sm">${order.invoiceAmount.toFixed(2)}</span>
                </div>
              )}

              {!order.invoiceAmount && (
                <div className="flex items-center gap-2 text-gray-500">
                  <span className="text-sm">Waiting for pricing review</span>
                </div>
              )}
            </div>
          </div>
          
          <div className="flex flex-col gap-2 w-full sm:w-auto sm:ml-4">
            <Button 
              onClick={onViewDetails} 
              variant={needsPayment ? "default" : "ghost"}
              className="w-full sm:w-auto justify-center sm:justify-start"
            >
              {needsPayment ? (
                <>
                  <CreditCard className="size-4 mr-2" />
                  Pay Now
                </>
              ) : (
                <>
                  View Details
                  <ChevronRight className="size-4 ml-1" />
                </>
              )}
            </Button>

            {canCancel && (
              <Button
                onClick={() => setCancelDialogOpen(true)}
                variant="outline"
                className="w-full sm:w-auto border-red-200 text-red-600 hover:bg-red-50"
              >
                <XCircle className="size-4 mr-1" />
                Cancel Order
              </Button>
            )}
          </div>
        </div>
      </Card>

      {canCancel && (
        <Dialog open={cancelDialogOpen} onOpenChange={setCancelDialogOpen}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Cancel Order</DialogTitle>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Order Number</p>
                <p className="text-gray-900">{order.orderNumber}</p>
                <p className="text-sm text-gray-600 mt-2 mb-1">Product</p>
                <p className="text-gray-900">{order.productName}</p>
                {order.invoiceAmount && (
                  <>
                    <p className="text-sm text-gray-600 mt-2 mb-1">Amount</p>
                    <p className="text-gray-900">${order.invoiceAmount.toFixed(2)}</p>
                  </>
                )}
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">
                  Cancellation Reason <span className="text-red-500">*</span>
                </label>
                <Textarea
                  value={cancelReason}
                  onChange={(e) => setCancelReason(e.target.value)}
                  placeholder="Please enter your reason for cancelling the order..."
                  rows={4}
                  className="w-full"
                />
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-sm text-blue-800">
                  💡 Note:<br />
                  • Pending review orders: No fees after cancellation<br />
                  • Pending payment orders: No payment required after cancellation<br />
                  • Administrator will process your request as soon as possible after submission
                </p>
              </div>
            </div>

            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setCancelDialogOpen(false)}
              >
                Back
              </Button>
              <Button
                onClick={handleCancelOrder}
                className="bg-red-600 hover:bg-red-700"
              >
                Confirm Cancellation
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}