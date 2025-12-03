import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { ArrowLeft, Package, User, MapPin, CreditCard, MessageSquare, Truck, Image as ImageIcon, FileText, DollarSign, ExternalLink, CheckCircle2, Clock } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';

type OrderDetailsProps = {
  orderId: string;
  onBack: () => void;
};

type OrderStatus = 'submitted' | 'invoice_generated' | 'paid' | 'procured' | 'received' | 'shipped' | 'delivered' | 'cancelled';

type Order = {
  id: string;
  orderNumber: string;
  createTime: string;
  status: OrderStatus;
  productLink: string;
  productName: string;
  quantity: number;
  size?: string;
  color?: string;
  notes?: string;
  
  // Invoice info
  reviewedDate?: string;
  invoiceNumber?: string;
  invoiceAmount?: number;
  paymentLink?: string;
  paymentDate?: string;
  
  // Procurement info
  procuredDate?: string;
  zaraOrderNumber?: string;
  zaraTrackingNumber?: string;
  
  // Shipping info
  receivedDate?: string;
  receivedImages?: string[];
  weight?: string;
  dimensions?: string;
  shippedDate?: string;
  internationalTrackingNumber?: string;
  carrier?: string;
  
  shippingAddress: {
    name: string;
    phone: string;
    address: string;
  };
  
  // Admin notes
  adminNotes?: string;
  
  // Additional fields
  deliveryCompany?: string;
  customerId?: string;
};

// Mock data
const mockOrders: Order[] = [
  {
    id: '1',
    orderNumber: 'B4M-20251120-001',
    createTime: '2025-11-20 10:30',
    status: 'submitted',
    productLink: 'https://www.zara.com/az/en/leather-jacket-p03918203.html',
    productName: 'Zara Leather Jacket',
    quantity: 1,
    size: 'M',
    color: 'Black',
    notes: 'Please ensure it is genuine leather',
    shippingAddress: {
      name: 'John Doe',
      phone: '+994 50 123 4567',
      address: '123 28 May Street, Nasimi District, Baku, Azerbaijan'
    }
  },
  {
    id: '2',
    orderNumber: 'B4M-20251119-005',
    createTime: '2025-11-19 14:20',
    status: 'invoice_generated',
    productLink: 'https://www.zara.com/az/en/sneakers-p12345678.html',
    productName: 'Zara Sneakers',
    quantity: 2,
    size: '42',
    color: 'White',
    reviewedDate: '2025-11-19 15:30',
    invoiceNumber: 'INV-20251119-005',
    invoiceAmount: 156.50,
    paymentLink: 'https://buy4me.az/pay/INV-20251119-005',
    adminNotes: 'Due to recent promotional activities, the product price is slightly higher than estimated, but quality is guaranteed. We recommend paying as soon as possible to avoid further price increases.',
    shippingAddress: {
      name: 'Jane Smith',
      phone: '+994 50 234 5678',
      address: '10th Floor, Business Center, Khatai District, Baku, Azerbaijan'
    }
  },
  {
    id: '3',
    orderNumber: 'B4M-20251118-012',
    createTime: '2025-11-18 09:15',
    status: 'paid',
    productLink: 'https://www.zara.com/az/en/dress-p09876543.html',
    productName: 'Zara Dress',
    quantity: 1,
    size: 'S',
    color: 'Red',
    reviewedDate: '2025-11-18 10:00',
    invoiceNumber: 'INV-20251118-012',
    invoiceAmount: 89.99,
    paymentLink: 'https://buy4me.az/pay/INV-20251118-012',
    paymentDate: '2025-11-18 16:45',
    shippingAddress: {
      name: 'Bob Johnson',
      phone: '+994 50 345 6789',
      address: 'Apartment 301, Building 5, Yasamal District, Baku, Azerbaijan'
    }
  },
  {
    id: '4',
    orderNumber: 'B4M-20251117-008',
    createTime: '2025-11-17 16:40',
    status: 'shipped',
    productLink: 'https://www.zara.com/az/en/coat-p99887766.html',
    productName: 'Zara Coat',
    quantity: 1,
    size: 'L',
    color: 'Gray',
    reviewedDate: '2025-11-17 17:00',
    invoiceNumber: 'INV-20251117-008',
    invoiceAmount: 199.99,
    paymentLink: 'https://buy4me.az/pay/INV-20251117-008',
    paymentDate: '2025-11-17 18:20',
    procuredDate: '2025-11-18 10:30',
    zaraOrderNumber: 'ZARA-20251118-001',
    zaraTrackingNumber: 'ZT-20251119-ABC123',
    receivedDate: '2025-11-19 14:20',
    receivedImages: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400'
    ],
    weight: '1.8kg',
    dimensions: '40x30x20cm',
    shippedDate: '2025-11-19 10:00',
    internationalTrackingNumber: 'AZ-INT-20251119-001',
    carrier: 'DHL Express',
    shippingAddress: {
      name: 'Alice Brown',
      phone: '+994 50 678 9012',
      address: '45 Peace Street, Narimanov District, Baku, Azerbaijan'
    },
    deliveryCompany: 'SF Express',
    customerId: 'CUST-20251117-008'
  }
];

const statusConfig: Record<OrderStatus, { label: string; color: string; description: string }> = {
  submitted: { 
    label: 'Pending Review', 
    color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    description: 'Order submitted, awaiting administrator review'
  },
  invoice_generated: { 
    label: 'Pending Payment', 
    color: 'bg-orange-100 text-orange-800 border-orange-200',
    description: 'Invoice generated, please complete payment'
  },
  paid: { 
    label: 'Paid - Pending Shipment', 
    color: 'bg-blue-100 text-blue-800 border-blue-200',
    description: 'Payment confirmed, procurement in progress'
  },
  procured: { 
    label: 'Procured', 
    color: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    description: 'Buy4Me has completed procurement'
  },
  received: { 
    label: 'Received at Warehouse', 
    color: 'bg-purple-100 text-purple-800 border-purple-200',
    description: 'Warehouse has received the package'
  },
  shipped: { 
    label: 'Shipped', 
    color: 'bg-green-100 text-green-800 border-green-200',
    description: 'Package is in transit'
  },
  delivered: { 
    label: 'Delivered', 
    color: 'bg-gray-100 text-gray-800 border-gray-200',
    description: 'Order completed'
  },
  cancelled: { 
    label: 'Cancelled', 
    color: 'bg-red-100 text-red-800 border-red-200',
    description: 'Order cancelled'
  }
};

export function CustomerCenter_OrderDetails({ orderId, onBack }: OrderDetailsProps) {
  const [order, setOrder] = useState<Order | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isPaying, setIsPaying] = useState(false);

  useEffect(() => {
    const foundOrder = mockOrders.find(o => o.id === orderId);
    setOrder(foundOrder || null);
    if (foundOrder?.receivedImages && foundOrder.receivedImages.length > 0) {
      setSelectedImage(foundOrder.receivedImages[0]);
    }
  }, [orderId]);

  const handlePayment = () => {
    setIsPaying(true);
    
    // Simulate payment process
    setTimeout(() => {
      setIsPaying(false);
      
      if (order) {
        setOrder({
          ...order,
          status: 'paid',
          paymentDate: new Date().toLocaleString('zh-CN')
        });
      }
      
      toast.success('Payment successful! Buy4Me will start procurement immediately');
    }, 2000);
  };

  if (!order) {
    return (
      <div className="p-8">
        <p className="text-gray-500">Order not found</p>
      </div>
    );
  }

  const statusInfo = statusConfig[order.status];

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <Button onClick={onBack} variant="ghost" className="mb-4 sm:mb-6 -ml-2">
        <ArrowLeft className="size-4 mr-2" />
        Back to Order List
      </Button>

      <div className="mb-4 sm:mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-2">
          <h1 className="text-gray-900 break-all">{order.orderNumber}</h1>
          <Badge className={statusInfo.color}>
            {statusInfo.label}
          </Badge>
        </div>
        <p className="text-gray-600 text-sm sm:text-base">Order Time: {order.createTime}</p>
        <p className="text-gray-500 text-sm mt-1">{statusInfo.description}</p>
      </div>

      <div className="grid gap-4 sm:gap-6">
        {/* Status Timeline */}
        <Card className="p-4 sm:p-6">
          <h3 className="text-gray-900 mb-4">Order Progress</h3>
          <div className="space-y-3">
            <div className="flex gap-3">
              <div className={`size-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                order.status !== 'submitted' ? 'bg-green-100' : 'bg-blue-100'
              }`}>
                {order.status !== 'submitted' ? (
                  <CheckCircle2 className="size-5 text-green-600" />
                ) : (
                  <Clock className="size-5 text-blue-600" />
                )}
              </div>
              <div>
                <p className="text-gray-900">Order Submitted</p>
                <p className="text-xs text-gray-500">{order.createTime}</p>
              </div>
            </div>

            {order.reviewedDate && (
              <div className="flex gap-3">
                <div className={`size-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  order.status === 'invoice_generated' ? 'bg-blue-100' : 'bg-green-100'
                }`}>
                  {order.status === 'invoice_generated' ? (
                    <Clock className="size-5 text-blue-600" />
                  ) : (
                    <CheckCircle2 className="size-5 text-green-600" />
                  )}
                </div>
                <div>
                  <p className="text-gray-900">Review Completed, Invoice Generated</p>
                  <p className="text-xs text-gray-500">{order.reviewedDate}</p>
                </div>
              </div>
            )}

            {order.paymentDate && (
              <div className="flex gap-3">
                <div className={`size-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  order.status === 'paid' && !order.procuredDate ? 'bg-blue-100' : 'bg-green-100'
                }`}>
                  <CheckCircle2 className="size-5 text-green-600" />
                </div>
                <div>
                  <p className="text-gray-900">Payment Successful</p>
                  <p className="text-xs text-gray-500">{order.paymentDate}</p>
                </div>
              </div>
            )}

            {order.procuredDate && (
              <div className="flex gap-3">
                <div className="size-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="size-5 text-green-600" />
                </div>
                <div>
                  <p className="text-gray-900">Buy4Me Has Completed Procurement</p>
                  <p className="text-xs text-gray-500">{order.procuredDate}</p>
                </div>
              </div>
            )}

            {order.receivedDate && (
              <div className="flex gap-3">
                <div className="size-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="size-5 text-green-600" />
                </div>
                <div>
                  <p className="text-gray-900">Received at Warehouse</p>
                  <p className="text-xs text-gray-500">{order.receivedDate}</p>
                </div>
              </div>
            )}

            {order.shippedDate && (
              <div className="flex gap-3">
                <div className="size-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="size-5 text-green-600" />
                </div>
                <div>
                  <p className="text-gray-900">Package Shipped</p>
                  <p className="text-xs text-gray-500">{order.shippedDate}</p>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* Invoice and Payment */}
        {order.invoiceNumber && (
          <Card className="p-4 sm:p-6">
            <div className="flex items-center gap-2 mb-4">
              <FileText className="size-5 text-blue-600" />
              <h2 className="text-gray-900">Invoice Information</h2>
            </div>

            <div className="space-y-3">
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="grid sm:grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-gray-500 mb-1">Invoice Number</p>
                    <p className="text-gray-900 break-all">{order.invoiceNumber}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 mb-1">Review Time</p>
                    <p className="text-gray-900">{order.reviewedDate}</p>
                  </div>
                  <div className="sm:col-span-2">
                    <p className="text-gray-500 mb-1">Amount Due</p>
                    <p className="text-gray-900">${order.invoiceAmount?.toFixed(2)}</p>
                  </div>
                </div>
              </div>

              {/* Admin Notes */}
              {order.adminNotes && (
                <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                  <p className="text-sm text-gray-500 mb-1">Review Notes</p>
                  <p className="text-sm text-blue-900 whitespace-pre-wrap">{order.adminNotes}</p>
                </div>
              )}

              {order.status === 'invoice_generated' && order.paymentLink && (
                <div className="bg-orange-50 border border-orange-200 p-4 rounded-lg">
                  <p className="text-orange-900 mb-3">
                    <DollarSign className="size-4 inline mr-1" />
                    Please complete payment to continue order processing
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button
                      onClick={handlePayment}
                      disabled={isPaying}
                      className="flex-1"
                    >
                      {isPaying ? 'Processing...' : `Pay Now $${order.invoiceAmount?.toFixed(2)}`}
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => window.open(order.paymentLink, '_blank')}
                      className="flex-1"
                    >
                      <ExternalLink className="size-4 mr-2" />
                      Open Payment Link
                    </Button>
                  </div>
                </div>
              )}

              {order.paymentDate && (
                <div className="bg-green-50 border border-green-200 p-3 rounded-lg">
                  <p className="text-green-900 text-sm">
                    <CheckCircle2 className="size-4 inline mr-1" />
                    Payment completed on {order.paymentDate}
                  </p>
                </div>
              )}
            </div>
          </Card>
        )}

        {/* Product Info */}
        <Card className="p-4 sm:p-6">
          <div className="flex items-center gap-2 mb-4">
            <Package className="size-5 text-blue-600" />
            <h2 className="text-gray-900">Product Information</h2>
          </div>

          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-500 mb-1">Product Link</p>
              <a
                href={order.productLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline text-sm break-all"
              >
                {order.productLink}
              </a>
            </div>

            <div className="grid sm:grid-cols-3 gap-3 text-sm">
              <div>
                <p className="text-gray-500 mb-1">Product Name</p>
                <p className="text-gray-900">{order.productName}</p>
              </div>
              <div>
                <p className="text-gray-500 mb-1">Quantity</p>
                <p className="text-gray-900">{order.quantity}</p>
              </div>
              {order.size && (
                <div>
                  <p className="text-gray-500 mb-1">Size</p>
                  <p className="text-gray-900">{order.size}</p>
                </div>
              )}
              {order.color && (
                <div>
                  <p className="text-gray-500 mb-1">Color</p>
                  <p className="text-gray-900">{order.color}</p>
                </div>
              )}
            </div>

            {order.notes && (
              <div>
                <p className="text-sm text-gray-500 mb-1">Notes</p>
                <p className="text-gray-900 text-sm">{order.notes}</p>
              </div>
            )}
          </div>
        </Card>

        {/* Shipping Address */}
        <Card className="p-4 sm:p-6">
          <div className="flex items-center gap-2 mb-4">
            <MapPin className="size-5 text-blue-600" />
            <h2 className="text-gray-900">Shipping Address</h2>
          </div>
          <div className="space-y-2 text-sm sm:text-base text-gray-600">
            <p><span className="text-gray-900">Recipient:</span>{order.shippingAddress.name}</p>
            <p className="break-all"><span className="text-gray-900">Phone:</span>{order.shippingAddress.phone}</p>
            <p className="break-words"><span className="text-gray-900">Address:</span>{order.shippingAddress.address}</p>
            {order.deliveryCompany && (
              <p><span className="text-gray-900">Preferred Delivery Company:</span>{order.deliveryCompany}</p>
            )}
            {order.customerId && (
              <p><span className="text-gray-900">Customer ID:</span>{order.customerId}</p>
            )}
          </div>
        </Card>

        {/* Procurement Info */}
        {order.procuredDate && (
          <Card className="p-4 sm:p-6">
            <div className="flex items-center gap-2 mb-4">
              <CreditCard className="size-5 text-blue-600" />
              <h2 className="text-gray-900">Procurement Information</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-gray-500 mb-1">Zara Order Number</p>
                <p className="text-gray-900 break-all">{order.zaraOrderNumber}</p>
              </div>
              <div>
                <p className="text-gray-500 mb-1">Zara Tracking Number</p>
                <p className="text-gray-900 break-all">{order.zaraTrackingNumber}</p>
              </div>
              <div>
                <p className="text-gray-500 mb-1">Procurement Time</p>
                <p className="text-gray-900">{order.procuredDate}</p>
              </div>
            </div>
          </Card>
        )}

        {/* Shipping Info */}
        {order.receivedDate && (
          <Card className="p-4 sm:p-6">
            <div className="flex items-center gap-2 mb-4">
              <Truck className="size-5 text-blue-600" />
              <h2 className="text-gray-900">Shipping Information</h2>
            </div>
            
            <div className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-gray-500 mb-1">Warehouse Receipt Time</p>
                  <p className="text-gray-900">{order.receivedDate}</p>
                </div>
                <div>
                  <p className="text-gray-500 mb-1">Package Weight</p>
                  <p className="text-gray-900">{order.weight}</p>
                </div>
                <div>
                  <p className="text-gray-500 mb-1">Package Dimensions</p>
                  <p className="text-gray-900">{order.dimensions}</p>
                </div>
                {order.carrier && (
                  <div>
                    <p className="text-gray-500 mb-1">Carrier</p>
                    <p className="text-gray-900">{order.carrier}</p>
                  </div>
                )}
                {order.internationalTrackingNumber && (
                  <div className="sm:col-span-2">
                    <p className="text-gray-500 mb-1">International Tracking Number</p>
                    <p className="text-blue-600 break-all">{order.internationalTrackingNumber}</p>
                  </div>
                )}
              </div>

              {order.receivedImages && order.receivedImages.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <ImageIcon className="size-4 text-gray-600" />
                    <p className="text-sm text-gray-600">Package Photos</p>
                  </div>
                  
                  <div className="mb-4 rounded-lg overflow-hidden bg-gray-100">
                    <ImageWithFallback
                      src={selectedImage || order.receivedImages[0]}
                      alt="Package Photo"
                      className="w-full h-64 sm:h-96 object-contain"
                    />
                  </div>
                  
                  {order.receivedImages.length > 1 && (
                    <div className="flex gap-2 overflow-x-auto pb-2">
                      {order.receivedImages.map((img, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedImage(img)}
                          className={`w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 ${
                            selectedImage === img ? 'border-blue-500' : 'border-gray-200'
                          }`}
                        >
                          <ImageWithFallback
                            src={img}
                            alt={`Thumbnail ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}