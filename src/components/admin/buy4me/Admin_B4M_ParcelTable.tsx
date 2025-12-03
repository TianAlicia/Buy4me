import { useState, useMemo } from 'react';
import { mockAdminOrders, AdminOrder } from '../mockData';
import { Button } from '../../ui/button';
import { Input } from '../../ui/input';
import { Badge } from '../../ui/badge';
import { Checkbox } from '../../ui/checkbox';
import { 
  Search, 
  Download, 
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  Package,
  Calendar,
  User,
  Truck,
  MapPin,
  PackageCheck
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../ui/select';

type ParcelStatus = 'arrived' | 'shipping' | 'delivered';

type Admin_B4M_ParcelTableProps = {
  status: ParcelStatus;
  onViewOrderDetails: (orderId: string) => void;
};

type SortField = 'orderNumber' | 'warehouseReceiveDate' | 'shippedDate' | 'deliveredDate' | 'customerName';
type SortDirection = 'asc' | 'desc';

const statusConfig = {
  arrived: { 
    title: 'Parcels Arrived at Warehouse', 
    description: 'Arrived at warehouse, awaiting packing for Azerbaijan',
    filter: (order: AdminOrder) => order.warehouseReceiveDate && !order.shippedDate
  },
  shipping: { 
    title: 'Shipping Parcels', 
    description: 'Shipped from warehouse, en route to Azerbaijan',
    filter: (order: AdminOrder) => order.shippedDate && !order.deliveredDate
  },
  delivered: { 
    title: 'Delivered Parcels', 
    description: 'Successfully delivered to customer',
    filter: (order: AdminOrder) => order.deliveredDate !== undefined
  }
};

export function Admin_B4M_ParcelTable({ status, onViewOrderDetails }: Admin_B4M_ParcelTableProps) {
  const [orders] = useState(mockAdminOrders);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrders, setSelectedOrders] = useState<string[]>([]);
  const [sortField, setSortField] = useState<SortField>(
    status === 'arrived' ? 'warehouseReceiveDate' :
    status === 'shipping' ? 'shippedDate' : 'deliveredDate'
  );
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [dateFilter, setDateFilter] = useState<string>('all');

  const config = statusConfig[status];

  // Filter and sort
  const filteredAndSortedOrders = useMemo(() => {
    let filtered = orders
      .filter(config.filter)
      .filter(order =>
        order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.trackingNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.internationalTrackingNumber?.toLowerCase().includes(searchTerm.toLowerCase())
      );

    // Date filter
    if (dateFilter !== 'all') {
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      
      filtered = filtered.filter(order => {
        let orderDate: Date;
        if (status === 'arrived' && order.warehouseReceiveDate) {
          orderDate = new Date(order.warehouseReceiveDate);
        } else if (status === 'shipping' && order.shippedDate) {
          orderDate = new Date(order.shippedDate);
        } else if (status === 'delivered' && order.deliveredDate) {
          orderDate = new Date(order.deliveredDate);
        } else {
          return false;
        }
        
        const diffDays = Math.floor((today.getTime() - orderDate.getTime()) / (1000 * 60 * 60 * 24));
        
        if (dateFilter === 'today') return diffDays === 0;
        if (dateFilter === 'week') return diffDays <= 7;
        if (dateFilter === 'month') return diffDays <= 30;
        return true;
      });
    }

    // Sort
    filtered.sort((a, b) => {
      let aValue: any = a[sortField];
      let bValue: any = b[sortField];

      if (sortField.includes('Date')) {
        aValue = aValue ? new Date(aValue).getTime() : 0;
        bValue = bValue ? new Date(bValue).getTime() : 0;
      }

      if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [orders, config.filter, searchTerm, dateFilter, sortField, sortDirection, status]);

  // Pagination
  const totalPages = Math.ceil(filteredAndSortedOrders.length / pageSize);
  const paginatedOrders = filteredAndSortedOrders.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // Sort handler
  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  // Select all handler
  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedOrders(paginatedOrders.map(o => o.id));
    } else {
      setSelectedOrders([]);
    }
  };

  // Select single handler
  const handleSelectOrder = (orderId: string, checked: boolean) => {
    if (checked) {
      setSelectedOrders([...selectedOrders, orderId]);
    } else {
      setSelectedOrders(selectedOrders.filter(id => id !== orderId));
    }
  };

  // Get status badge
  const getStatusBadge = (order: AdminOrder) => {
    if (order.deliveredDate) {
      return <Badge className="bg-emerald-100 text-emerald-800 border-emerald-300">Delivered</Badge>;
    }
    if (order.shippedDate) {
      return <Badge className="bg-purple-100 text-purple-800 border-purple-300">In Transit</Badge>;
    }
    if (order.warehouseReceiveDate) {
      return <Badge className="bg-cyan-100 text-cyan-800 border-cyan-300">At Warehouse</Badge>;
    }
    return <Badge className="bg-orange-100 text-orange-800 border-orange-300">Processing</Badge>;
  };

  // Export function
  const handleExport = () => {
    alert(`Export ${selectedOrders.length > 0 ? selectedOrders.length : filteredAndSortedOrders.length} parcel records`);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Page Title and Statistics */}
      <div className="mb-4">
        <h1 className="text-gray-900 mb-2">{config.title}</h1>
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-600">
            {config.description} · Total {filteredAndSortedOrders.length} parcels
            {selectedOrders.length > 0 && ` · ${selectedOrders.length} selected`}
          </p>
          <Button variant="outline" size="sm" onClick={handleExport}>
            <Download className="size-4 mr-2" />
            Export Data
          </Button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white border border-gray-200 rounded-lg p-4 mb-4">
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-gray-400" />
            <Input
              placeholder="Search order number, customer name, tracking number..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="pl-10"
            />
          </div>
          <Select value={dateFilter} onValueChange={setDateFilter}>
            <SelectTrigger className="w-full lg:w-40">
              <SelectValue placeholder="Time Range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Time</SelectItem>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="week">Last 7 Days</SelectItem>
              <SelectItem value="month">Last 30 Days</SelectItem>
            </SelectContent>
          </Select>
          <Select value={pageSize.toString()} onValueChange={(v) => {
            setPageSize(parseInt(v));
            setCurrentPage(1);
          }}>
            <SelectTrigger className="w-full lg:w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="10">10 per page</SelectItem>
              <SelectItem value="20">20 per page</SelectItem>
              <SelectItem value="50">50 per page</SelectItem>
              <SelectItem value="100">100 per page</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 bg-white border border-gray-200 rounded-lg overflow-hidden flex flex-col">
        <div className="overflow-x-auto flex-1">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200 sticky top-0">
              <tr>
                <th className="px-4 py-3 text-left w-12">
                  <Checkbox
                    checked={paginatedOrders.length > 0 && selectedOrders.length === paginatedOrders.length}
                    onCheckedChange={handleSelectAll}
                  />
                </th>
                <th className="px-4 py-3 text-left">
                  <button
                    onClick={() => handleSort('orderNumber')}
                    className="flex items-center gap-1 hover:text-cyan-600 transition-colors"
                  >
                    <span className="text-xs text-gray-700 uppercase">Order Number</span>
                    <ArrowUpDown className="size-3" />
                  </button>
                </th>
                <th className="px-4 py-3 text-left">
                  <button
                    onClick={() => handleSort('customerName')}
                    className="flex items-center gap-1 hover:text-cyan-600 transition-colors"
                  >
                    <span className="text-xs text-gray-700 uppercase">Customer</span>
                    <ArrowUpDown className="size-3" />
                  </button>
                </th>
                <th className="px-4 py-3 text-left">
                  <span className="text-xs text-gray-700 uppercase">Shipping Address</span>
                </th>
                <th className="px-4 py-3 text-left">
                  <span className="text-xs text-gray-700 uppercase">Status</span>
                </th>
                <th className="px-4 py-3 text-left">
                  <button
                    onClick={() => handleSort(
                      status === 'arrived' ? 'warehouseReceiveDate' :
                      status === 'shipping' ? 'shippedDate' : 'deliveredDate'
                    )}
                    className="flex items-center gap-1 hover:text-cyan-600 transition-colors"
                  >
                    <span className="text-xs text-gray-700 uppercase">
                      {status === 'arrived' ? 'Arrival Time' : 
                       status === 'shipping' ? 'Shipment Time' : 'Delivery Time'}
                    </span>
                    <ArrowUpDown className="size-3" />
                  </button>
                </th>
                <th className="px-4 py-3 text-right">
                  <span className="text-xs text-gray-700 uppercase">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {paginatedOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-gray-500">
                    <Package className="size-12 mx-auto mb-3 text-gray-400" />
                    <p>No parcel data</p>
                  </td>
                </tr>
              ) : (
                paginatedOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <Checkbox
                        checked={selectedOrders.includes(order.id)}
                        onCheckedChange={(checked) => handleSelectOrder(order.id, checked as boolean)}
                      />
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-cyan-600 hover:text-cyan-700 cursor-pointer"
                        onClick={() => onViewOrderDetails(order.id)}>
                        {order.orderNumber}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <User className="size-4 text-gray-400" />
                        <span className="text-sm text-gray-900">{order.customerName}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1 max-w-xs">
                        <MapPin className="size-3 text-gray-400 flex-shrink-0" />
                        <span className="text-sm text-gray-600 truncate">
                          {order.shippingAddress?.address || 'Not provided'}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {getStatusBadge(order)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <Calendar className="size-3 text-gray-400" />
                        {status === 'arrived' ? order.warehouseReceiveDate :
                         status === 'shipping' ? order.shippedDate :
                         order.deliveredDate}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onViewOrderDetails(order.id)}
                      >
                        <Eye className="size-4 mr-1" />
                        View
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="border-t border-gray-200 px-4 py-3 flex items-center justify-between bg-gray-50">
            <div className="text-sm text-gray-600">
              Showing {(currentPage - 1) * pageSize + 1} - {Math.min(currentPage * pageSize, filteredAndSortedOrders.length)} of {filteredAndSortedOrders.length} entries
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="size-4" />
              </Button>
              <div className="flex items-center gap-1">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum;
                  if (totalPages <= 5) {
                    pageNum = i + 1;
                  } else if (currentPage <= 3) {
                    pageNum = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i;
                  } else {
                    pageNum = currentPage - 2 + i;
                  }
                  return (
                    <Button
                      key={pageNum}
                      variant={currentPage === pageNum ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setCurrentPage(pageNum)}
                      className="w-8 h-8 p-0"
                    >
                      {pageNum}
                    </Button>
                  );
                })}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
              >
                <ChevronRight className="size-4" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}