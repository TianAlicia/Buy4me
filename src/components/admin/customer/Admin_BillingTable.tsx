import { useState, useMemo } from 'react';
import { mockAdminOrders, AdminOrder } from '../mockData';
import { Button } from '../../ui/button';
import { Input } from '../../ui/input';
import { Badge } from '../../ui/badge';
import { Checkbox } from '../../ui/checkbox';
import { Card } from '../../ui/card';
import { 
  Search, 
  Download, 
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  DollarSign,
  Calendar,
  User,
  TrendingUp,
  TrendingDown,
  Wallet,
  Package,
  CreditCard
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../ui/select';

type SortField = 'orderNumber' | 'paymentDate' | 'customerName' | 'invoiceAmount';
type SortDirection = 'asc' | 'desc';

export function Admin_BillingTable() {
  const [orders] = useState(mockAdminOrders);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrders, setSelectedOrders] = useState<string[]>([]);
  const [sortField, setSortField] = useState<SortField>('paymentDate');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [dateFilter, setDateFilter] = useState<string>('all');

  // Financial statistics
  const statistics = useMemo(() => {
    const paidOrders = orders.filter(o => o.paymentDate && o.invoiceAmount);
    const totalRevenue = paidOrders.reduce((sum, o) => sum + (o.invoiceAmount || 0), 0);
    const totalOrders = paidOrders.length;
    const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

    // This month data
    const now = new Date();
    const thisMonth = paidOrders.filter(o => {
      const paymentDate = new Date(o.paymentDate!);
      return paymentDate.getMonth() === now.getMonth() && 
             paymentDate.getFullYear() === now.getFullYear();
    });
    const monthRevenue = thisMonth.reduce((sum, o) => sum + (o.invoiceAmount || 0), 0);

    // Last month data
    const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const lastMonthOrders = paidOrders.filter(o => {
      const paymentDate = new Date(o.paymentDate!);
      return paymentDate.getMonth() === lastMonth.getMonth() && 
             paymentDate.getFullYear() === lastMonth.getFullYear();
    });
    const lastMonthRevenue = lastMonthOrders.reduce((sum, o) => sum + (o.invoiceAmount || 0), 0);

    const monthGrowth = lastMonthRevenue > 0 
      ? ((monthRevenue - lastMonthRevenue) / lastMonthRevenue * 100).toFixed(1)
      : '0';

    return {
      totalRevenue,
      totalOrders,
      avgOrderValue,
      monthRevenue,
      monthOrders: thisMonth.length,
      monthGrowth: parseFloat(monthGrowth)
    };
  }, [orders]);

  // Filter and sort
  const filteredAndSortedOrders = useMemo(() => {
    let filtered = orders
      .filter(o => o.paymentDate && o.invoiceAmount) // Only show paid orders
      .filter(order =>
        order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.customerName.toLowerCase().includes(searchTerm.toLowerCase())
      );

    // Date filter
    if (dateFilter !== 'all') {
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      
      filtered = filtered.filter(order => {
        if (!order.paymentDate) return false;
        const orderDate = new Date(order.paymentDate);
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

      if (sortField === 'invoiceAmount') {
        aValue = parseFloat(aValue || '0');
        bValue = parseFloat(bValue || '0');
      }

      if (sortField === 'paymentDate') {
        aValue = aValue ? new Date(aValue).getTime() : 0;
        bValue = bValue ? new Date(bValue).getTime() : 0;
      }

      if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [orders, searchTerm, dateFilter, sortField, sortDirection]);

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
      setSelectedOrders(paginatedOrders.map(o => o.orderId));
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

  // Export function
  const handleExport = () => {
    alert(`Export ${selectedOrders.length > 0 ? selectedOrders.length : filteredAndSortedOrders.length} financial records`);
  };

  return (
    <div className="flex flex-col h-full p-4 sm:p-6 lg:p-8">
      {/* Page Title */}
      <div className="mb-6">
        <h1 className="text-gray-900 mb-1">Financial Management</h1>
        <p className="text-sm text-gray-600">View revenue statistics and transaction records</p>
      </div>

      {/* Financial Statistics Cards - 3x2 Layout */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <Card className="p-4 border-l-4 border-purple-200">
          <div className="flex items-center justify-between mb-2">
            <div className="size-10 bg-purple-50 rounded-lg flex items-center justify-center">
              <DollarSign className="size-5 text-purple-600" />
            </div>
          </div>
          <p className="text-sm text-gray-600 mb-1">Total Revenue</p>
          <p className="text-2xl text-gray-900 mb-1">${statistics.totalRevenue.toFixed(2)}</p>
          <p className="text-xs text-gray-500">{statistics.totalOrders} transactions</p>
        </Card>

        <Card className="p-4 border-l-4 border-cyan-200">
          <div className="flex items-center justify-between mb-2">
            <div className="size-10 bg-cyan-50 rounded-lg flex items-center justify-center">
              <Wallet className="size-5 text-cyan-600" />
            </div>
          </div>
          <p className="text-sm text-gray-600 mb-1">This Month Revenue</p>
          <p className="text-2xl text-gray-900 mb-1">${statistics.monthRevenue.toFixed(2)}</p>
          <div className="flex items-center gap-1">
            {statistics.monthGrowth >= 0 ? (
              <>
                <TrendingUp className="size-3 text-green-600" />
                <span className="text-xs text-green-600">+{statistics.monthGrowth}%</span>
              </>
            ) : (
              <>
                <TrendingDown className="size-3 text-red-600" />
                <span className="text-xs text-red-600">{statistics.monthGrowth}%</span>
              </>
            )}
            <span className="text-xs text-gray-500">vs last month</span>
          </div>
        </Card>

        <Card className="p-4 border-l-4 border-pink-200 col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between mb-2">
            <div className="size-10 bg-pink-50 rounded-lg flex items-center justify-center">
              <CreditCard className="size-5 text-pink-600" />
            </div>
          </div>
          <p className="text-sm text-gray-600 mb-1">Average Order Value</p>
          <p className="text-2xl text-gray-900 mb-1">${statistics.avgOrderValue.toFixed(2)}</p>
          <p className="text-xs text-gray-500">{statistics.monthOrders} orders this month</p>
        </Card>
      </div>

      {/* Filter Bar */}
      <div className="bg-white border border-gray-200 rounded-lg p-4 mb-4">
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-gray-400" />
            <Input
              placeholder="Search order number, customer name..."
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
          <Button variant="outline" size="sm" onClick={handleExport}>
            <Download className="size-4 mr-2" />
            Export
          </Button>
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
                  <span className="text-xs text-gray-700 uppercase">Product</span>
                </th>
                <th className="px-4 py-3 text-left">
                  <button
                    onClick={() => handleSort('invoiceAmount')}
                    className="flex items-center gap-1 hover:text-cyan-600 transition-colors"
                  >
                    <span className="text-xs text-gray-700 uppercase">Amount</span>
                    <ArrowUpDown className="size-3" />
                  </button>
                </th>
                <th className="px-4 py-3 text-left">
                  <span className="text-xs text-gray-700 uppercase">Payment Method</span>
                </th>
                <th className="px-4 py-3 text-left">
                  <button
                    onClick={() => handleSort('paymentDate')}
                    className="flex items-center gap-1 hover:text-cyan-600 transition-colors"
                  >
                    <span className="text-xs text-gray-700 uppercase">Payment Date</span>
                    <ArrowUpDown className="size-3" />
                  </button>
                </th>
                <th className="px-4 py-3 text-left">
                  <span className="text-xs text-gray-700 uppercase">Status</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {paginatedOrders.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center text-gray-500">
                    <Package className="size-12 mx-auto mb-3 text-gray-400" />
                    <p>No transaction records</p>
                  </td>
                </tr>
              ) : (
                paginatedOrders.map((order) => (
                  <tr key={order.orderId} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <Checkbox
                        checked={selectedOrders.includes(order.orderId)}
                        onCheckedChange={(checked) => handleSelectOrder(order.orderId, checked as boolean)}
                      />
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-cyan-600 font-mono">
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
                      <div className="max-w-xs">
                        <p className="text-sm text-gray-900 truncate">{order.productName}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <DollarSign className="size-3 text-gray-400" />
                        <span className="text-sm text-gray-900">${order.invoiceAmount?.toFixed(2)}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <Badge className="bg-blue-100 text-blue-800 border-blue-300">
                        {order.paymentMethod || 'Online Payment'}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <Calendar className="size-3 text-gray-400" />
                        {order.paymentDate}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <Badge className="bg-green-100 text-green-800 border-green-300">
                        Paid
                      </Badge>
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

      <p className="text-sm text-gray-500 mt-4">
        💡 Tip: Financial data includes transaction records for all paid orders
      </p>
    </div>
  );
}
