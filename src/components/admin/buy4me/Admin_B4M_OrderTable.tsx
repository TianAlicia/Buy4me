import { useState, useMemo } from 'react';
import { mockAdminOrders, AdminOrder } from '../mockData';
import { Button } from '../../ui/button';
import { Input } from '../../ui/input';
import { Badge } from '../../ui/badge';
import { Checkbox } from '../../ui/checkbox';
import { 
  Search, 
  Filter, 
  Download, 
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  FileText,
  CheckCircle,
  XCircle,
  Package,
  DollarSign,
  Calendar,
  User
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../ui/select';

type Admin_B4M_OrderTableProps = {
  status: 'all' | 'submitted' | 'pending_payment' | 'paid' | 'procured' | 'special';
  onViewOrderDetails: (orderId: string) => void;
};

type SortField = 'orderNumber' | 'submitDate' | 'customerName' | 'totalAmount' | 'status';
type SortDirection = 'asc' | 'desc';

const statusConfig = {
  all: { title: 'All Orders', filter: (order: AdminOrder) => true },
  submitted: { title: 'Pending Review Orders', filter: (order: AdminOrder) => order.status === 'submitted' && !order.specialStatus },
  pending_payment: { title: 'Pending Payment Orders', filter: (order: AdminOrder) => order.status === 'invoice_generated' && !order.specialStatus },
  paid: { title: 'Pending Procurement Orders', filter: (order: AdminOrder) => order.status === 'paid' && !order.specialStatus },
  procured: { title: 'Procured Orders', filter: (order: AdminOrder) => order.status === 'procured' && !order.specialStatus },
  special: { title: 'Special Orders', filter: (order: AdminOrder) => order.specialStatus !== undefined }
};

const statusBadgeConfig: Record<string, { label: string; className: string }> = {
  submitted: { label: 'Pending Review', className: 'bg-yellow-100 text-yellow-800 border-yellow-300' },
  invoice_generated: { label: 'Pending Payment', className: 'bg-orange-100 text-orange-800 border-orange-300' },
  paid: { label: 'Pending Procurement', className: 'bg-blue-100 text-blue-800 border-blue-300' },
  procured: { label: 'Procured', className: 'bg-green-100 text-green-800 border-green-300' },
  received: { label: 'Received', className: 'bg-cyan-100 text-cyan-800 border-cyan-300' },
  shipped: { label: 'Shipped', className: 'bg-purple-100 text-purple-800 border-purple-300' },
  delivered: { label: 'Delivered', className: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
};

export function Admin_B4M_OrderTable({ status, onViewOrderDetails }: Admin_B4M_OrderTableProps) {
  const [orders] = useState(mockAdminOrders);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrders, setSelectedOrders] = useState<string[]>([]);
  const [sortField, setSortField] = useState<SortField>('submitDate');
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
        order.productName.toLowerCase().includes(searchTerm.toLowerCase())
      );

    // Date filter
    if (dateFilter !== 'all') {
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      
      filtered = filtered.filter(order => {
        const orderDate = new Date(order.submitDate);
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

      if (sortField === 'totalAmount') {
        aValue = parseFloat(aValue);
        bValue = parseFloat(bValue);
      }

      if (sortField === 'submitDate') {
        aValue = new Date(aValue).getTime();
        bValue = new Date(bValue).getTime();
      }

      if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [orders, config.filter, searchTerm, dateFilter, sortField, sortDirection]);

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
    if (order.specialStatus) {
      return <Badge className="bg-red-100 text-red-800 border-red-300">Special Order</Badge>;
    }
    const config = statusBadgeConfig[order.status] || statusBadgeConfig.submitted;
    return <Badge className={config.className}>{config.label}</Badge>;
  };

  // Export function
  const handleExport = () => {
    alert(`Export ${selectedOrders.length > 0 ? selectedOrders.length : filteredAndSortedOrders.length} order records`);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Page Title and Statistics */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h1 className="text-gray-900">{config.title}</h1>
            <p className="text-sm text-gray-600 mt-1">
              Total {filteredAndSortedOrders.length} orders
              {selectedOrders.length > 0 && ` / ${selectedOrders.length} selected`}
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handleExport}>
              <Download className="size-4 mr-2" />
              Export Data
            </Button>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white border border-gray-200 rounded-lg p-4 mb-4">
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-gray-400" />
            <Input
              placeholder="Search order number, customer name, product name..."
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
                <th className="px-4 py-3 text-left min-w-[200px]">
                  <span className="text-xs text-gray-700 uppercase">Product Info</span>
                </th>
                <th className="px-4 py-3 text-left">
                  <button
                    onClick={() => handleSort('totalAmount')}
                    className="flex items-center gap-1 hover:text-cyan-600 transition-colors"
                  >
                    <span className="text-xs text-gray-700 uppercase">Amount</span>
                    <ArrowUpDown className="size-3" />
                  </button>
                </th>
                <th className="px-4 py-3 text-left">
                  <span className="text-xs text-gray-700 uppercase">Status</span>
                </th>
                <th className="px-4 py-3 text-left">
                  <button
                    onClick={() => handleSort('submitDate')}
                    className="flex items-center gap-1 hover:text-cyan-600 transition-colors"
                  >
                    <span className="text-xs text-gray-700 uppercase">Submit Time</span>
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
                  <td colSpan={8} className="px-4 py-12 text-center text-gray-500">
                    <Package className="size-12 mx-auto mb-3 text-gray-400" />
                    <p>No order data</p>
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
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-cyan-600 hover:text-cyan-700 cursor-pointer"
                          onClick={() => onViewOrderDetails(order.id)}>
                          {order.orderNumber}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <User className="size-4 text-gray-400" />
                        <span className="text-sm text-gray-900">{order.customerName}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="max-w-xs">
                        <p className="text-sm text-gray-900 truncate">{order.productName}</p>
                        <p className="text-xs text-gray-500 truncate">{order.productLink}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <DollarSign className="size-3 text-gray-400" />
                        <span className="text-sm text-gray-900">${order.totalAmount}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {getStatusBadge(order)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <Calendar className="size-3 text-gray-400" />
                        {order.submitDate}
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