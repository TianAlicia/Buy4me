import { useState } from 'react';
import { mockAdminOrders } from '../mockData';
import { Card } from '../../ui/card';
import { Package, PackageCheck, Truck, AlertCircle, ArrowRight, Clock } from 'lucide-react';
import { Button } from '../../ui/button';

type Admin_WH_MainProps = {
  onViewOrderDetails: (orderId: string) => void;
  onNavigate?: (view: any) => void;
};

export function Admin_WH_Main({ onViewOrderDetails, onNavigate }: Admin_WH_MainProps) {
  const [orders] = useState(mockAdminOrders);

  const pendingOrders = orders.filter(o => o.status === 'procured' && !o.warehouseReceiveDate);
  const receivedOrders = orders.filter(o => o.warehouseReceiveDate && !o.shippedDate);
  const shippedOrders = orders.filter(o => o.shippedDate && o.status !== 'delivered');
  const cancelledOrders = orders.filter(o => o.status === 'cancelled' || o.status === 'rejected');

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-gray-900 mb-2">Warehouse Management Center</h1>
        <p className="text-sm text-gray-600">
          Parcel Receiving, Packing & Shipping Management · {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>

      {/* Quick Navigation Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card 
          className="p-6 border-l-4 border-orange-200 hover:shadow-md transition-all cursor-pointer"
          onClick={() => onNavigate?.('wh-pending')}
        >
          <div className="flex items-start justify-between mb-4">
            <div className="size-12 bg-orange-50 rounded-lg flex items-center justify-center">
              <Package className="size-6 text-orange-600" />
            </div>
            <ArrowRight className="size-5 text-gray-400" />
          </div>
          <h3 className="text-gray-900 mb-1">Pending Receipt</h3>
          <p className="text-3xl text-orange-600 mb-2">{pendingOrders.length}</p>
          <p className="text-sm text-gray-500">Waiting for Buy4Me delivery</p>
        </Card>

        <Card 
          className="p-6 border-l-4 border-cyan-200 hover:shadow-md transition-all cursor-pointer"
          onClick={() => onNavigate?.('wh-received')}
        >
          <div className="flex items-start justify-between mb-4">
            <div className="size-12 bg-cyan-50 rounded-lg flex items-center justify-center">
              <PackageCheck className="size-6 text-cyan-600" />
            </div>
            <ArrowRight className="size-5 text-gray-400" />
          </div>
          <h3 className="text-gray-900 mb-1">Pending Packing</h3>
          <p className="text-3xl text-cyan-600 mb-2">{receivedOrders.length}</p>
          <p className="text-sm text-gray-500">Received, awaiting packing</p>
        </Card>

        <Card 
          className="p-6 border-l-4 border-green-200 hover:shadow-md transition-all cursor-pointer"
          onClick={() => onNavigate?.('wh-shipped')}
        >
          <div className="flex items-start justify-between mb-4">
            <div className="size-12 bg-green-50 rounded-lg flex items-center justify-center">
              <Truck className="size-6 text-green-600" />
            </div>
            <ArrowRight className="size-5 text-gray-400" />
          </div>
          <h3 className="text-gray-900 mb-1">Shipped</h3>
          <p className="text-3xl text-green-600 mb-2">{shippedOrders.length}</p>
          <p className="text-sm text-gray-500">Shipping to Azerbaijan</p>
        </Card>

        <Card 
          className="p-6 border-l-4 border-red-200 hover:shadow-md transition-all cursor-pointer"
          onClick={() => onNavigate?.('wh-cancelled')}
        >
          <div className="flex items-start justify-between mb-4">
            <div className="size-12 bg-red-50 rounded-lg flex items-center justify-center">
              <AlertCircle className="size-6 text-red-600" />
            </div>
            <ArrowRight className="size-5 text-gray-400" />
          </div>
          <h3 className="text-gray-900 mb-1">Cancelled/Rejected</h3>
          <p className="text-3xl text-red-600 mb-2">{cancelledOrders.length}</p>
          <p className="text-sm text-gray-500">Needs processing</p>
        </Card>
      </div>
    </div>
  );
}