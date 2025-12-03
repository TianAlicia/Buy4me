// Mock data for admin portal

export type AdminOrder = {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  createTime: string;
  submitDate?: string; // Alias for createTime for backwards compatibility
  totalAmount?: number; // Alias for invoiceAmount for backwards compatibility
  status: 'submitted' | 'invoice_generated' | 'paid' | 'procured' | 'received' | 'packed' | 'shipped' | 'delivered' | 'cancelled';
  productLink: string;
  productName: string;
  quantity: number;
  size?: string;
  color?: string;
  notes?: string;
  
  // Invoice and payment (Admin generates after review)
  reviewedDate?: string;
  invoiceNumber?: string;
  invoiceAmount?: number;
  paymentLink?: string;
  paymentDate?: string;
  adminNotes?: string; // Admin review notes
  
  // Procurement info (Buy4Me admin)
  zaraOrderNumber?: string;
  zaraTrackingNumber?: string;
  procuredDate?: string;
  purchaseProofImages?: string[]; // Purchase proof images
  
  // Special order handling
  specialStatus?: 'out_of_stock' | 'price_changed' | 'need_confirmation' | 'other';
  specialNote?: string; // Special situation notes
  
  // Warehouse info
  receivedDate?: string;
  warehouseReceiveDate?: string; // Warehouse receive date
  receivedImages?: string[];
  packageCount?: number;
  weight?: string;
  dimensions?: string;
  
  // Shipping info
  shippedDate?: string;
  trackingNumber?: string; // Local tracking number
  internationalTrackingNumber?: string;
  carrier?: string;
  deliveredDate?: string; // Delivery date
  
  // Tracking information
  trackingHistory?: Array<{
    time: string;
    location: string;
    status: string;
    description: string;
  }>;
  
  // Customer address
  shippingAddress: {
    name: string;
    phone: string;
    address: string;
  };
  
  // Delivery info
  deliveryCompany?: string; // Customer specified delivery company
  customerId?: string; // Customer ID
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  registeredDate: string;
  totalOrders: number;
  totalSpent: number;
  status: 'active' | 'frozen';
  addresses: Array<{
    id: string;
    name: string;
    phone: string;
    address: string;
    isDefault: boolean;
  }>;
};

export type BillingRecord = {
  id: string;
  type: 'refund' | 'additional' | 'settlement';
  customerName: string;
  orderNumber: string;
  amount: number;
  reason: string;
  status: 'pending' | 'completed';
  createTime: string;
};

export const mockAdminOrders: AdminOrder[] = [
  {
    id: '1',
    orderNumber: 'B4M-20251120-001',
    customerName: 'Zhang San',
    customerEmail: 'zhang.san@example.com',
    createTime: '2025-11-20 10:30',
    submitDate: '2025-11-20 10:30', // Alias for createTime for backwards compatibility
    status: 'submitted',
    productLink: 'https://www.zara.com/az/en/leather-jacket-p03918203.html',
    productName: 'Zara Leather Jacket',
    quantity: 1,
    size: 'M',
    color: 'Black',
    notes: 'Please ensure it is genuine leather',
    shippingAddress: {
      name: 'Zhang San',
      phone: '+994 50 123 4567',
      address: '123 28 May Street, Nasimi District, Baku, Azerbaijan'
    }
  },
  {
    id: '2',
    orderNumber: 'B4M-20251119-005',
    customerName: 'Li Si',
    customerEmail: 'li.si@example.com',
    createTime: '2025-11-19 14:20',
    submitDate: '2025-11-19 14:20', // Alias for createTime for backwards compatibility
    status: 'invoice_generated',
    productLink: 'https://www.zara.com/az/en/sneakers-p12345678.html',
    productName: 'Zara Sneakers',
    quantity: 2,
    size: '42',
    color: 'White',
    reviewedDate: '2025-11-19 15:30',
    invoiceNumber: 'INV-20251119-005',
    invoiceAmount: 156.50,
    totalAmount: 156.50, // Alias for invoiceAmount for backwards compatibility
    paymentLink: 'https://buy4me.az/pay/INV-20251119-005',
    adminNotes: 'Due to recent promotional activities, the product price is slightly higher than estimated, but quality is guaranteed. Please pay as soon as possible to avoid further price increases.',
    shippingAddress: {
      name: 'Li Si',
      phone: '+994 50 234 5678',
      address: '10th Floor, Business Center Building, Khatai District, Baku, Azerbaijan'
    },
    customerId: 'CUST-001',
    deliveryCompany: 'DHL Express'
  },
  {
    id: '3',
    orderNumber: 'B4M-20251118-012',
    customerName: 'Wang Wu',
    customerEmail: 'wang.wu@example.com',
    createTime: '2025-11-18 09:15',
    submitDate: '2025-11-18 09:15', // Alias for createTime for backwards compatibility
    status: 'paid',
    productLink: 'https://www.zara.com/az/en/dress-p09876543.html',
    productName: 'Zara Dress',
    quantity: 1,
    size: 'S',
    color: 'Red',
    reviewedDate: '2025-11-18 10:00',
    invoiceNumber: 'INV-20251118-012',
    invoiceAmount: 89.99,
    totalAmount: 89.99, // Alias for invoiceAmount for backwards compatibility
    paymentLink: 'https://buy4me.az/pay/INV-20251118-012',
    paymentDate: '2025-11-18 16:45',
    shippingAddress: {
      name: 'Wang Wu',
      phone: '+994 50 345 6789',
      address: 'Room 301, Building 5, Yasamal District, Baku, Azerbaijan'
    }
  },
  {
    id: '4',
    orderNumber: 'B4M-20251117-008',
    customerName: 'Zhao Liu',
    customerEmail: 'zhao.liu@example.com',
    createTime: '2025-11-17 16:40',
    submitDate: '2025-11-17 16:40', // Alias for createTime for backwards compatibility
    status: 'procured',
    productLink: 'https://www.zara.com/az/en/jeans-p11223344.html',
    productName: 'Zara Jeans',
    quantity: 1,
    size: '32',
    color: 'Navy Blue',
    reviewedDate: '2025-11-17 17:00',
    invoiceNumber: 'INV-20251117-008',
    invoiceAmount: 65.00,
    totalAmount: 65.00, // Alias for invoiceAmount for backwards compatibility
    paymentLink: 'https://buy4me.az/pay/INV-20251117-008',
    paymentDate: '2025-11-17 18:20',
    zaraOrderNumber: 'ZARA-20251118-001',
    zaraTrackingNumber: 'ZT-20251119-ABC123',
    procuredDate: '2025-11-18 10:30',
    purchaseProofImages: [
      'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=400',
      'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=400'
    ],
    shippingAddress: {
      name: 'Zhao Liu',
      phone: '+994 50 456 7890',
      address: '88 Seaside Boulevard, Sabail District, Baku, Azerbaijan'
    },
    customerId: 'CUST-002',
    deliveryCompany: 'FedEx'
  },
  {
    id: '5',
    orderNumber: 'B4M-20251116-003',
    customerName: 'Sun Qi',
    customerEmail: 'sun.qi@example.com',
    createTime: '2025-11-16 11:25',
    submitDate: '2025-11-16 11:25', // Alias for createTime for backwards compatibility
    status: 'received',
    productLink: 'https://www.zara.com/az/en/boots-p55667788.html',
    productName: 'Zara Ankle Boots',
    quantity: 1,
    size: '38',
    color: 'Brown',
    reviewedDate: '2025-11-16 12:00',
    invoiceNumber: 'INV-20251116-003',
    invoiceAmount: 125.00,
    totalAmount: 125.00, // Alias for invoiceAmount for backwards compatibility
    paymentLink: 'https://buy4me.az/pay/INV-20251116-003',
    paymentDate: '2025-11-16 14:30',
    zaraOrderNumber: 'ZARA-20251117-002',
    zaraTrackingNumber: 'ZT-20251118-DEF456',
    procuredDate: '2025-11-17 09:15',
    receivedDate: '2025-11-19 14:20',
    warehouseReceiveDate: '2025-11-18 15:00', // Warehouse receive date
    receivedImages: [
      'https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=400',
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400'
    ],
    weight: '1.2kg',
    dimensions: '35x25x15cm',
    packageCount: 1,
    shippingAddress: {
      name: 'Sun Qi',
      phone: '+994 50 567 8901',
      address: '12 Freedom Square, Binagadi District, Baku, Azerbaijan'
    }
  },
  {
    id: '6',
    orderNumber: 'B4M-20251115-007',
    customerName: 'Zhou Ba',
    customerEmail: 'zhou.ba@example.com',
    createTime: '2025-11-15 13:50',
    submitDate: '2025-11-15 13:50', // Alias for createTime for backwards compatibility
    status: 'shipped',
    productLink: 'https://www.zara.com/az/en/coat-p99887766.html',
    productName: 'Zara Coat',
    quantity: 1,
    size: 'L',
    color: 'Gray',
    reviewedDate: '2025-11-15 14:30',
    invoiceNumber: 'INV-20251115-007',
    invoiceAmount: 199.99,
    totalAmount: 199.99, // Alias for invoiceAmount for backwards compatibility
    paymentLink: 'https://buy4me.az/pay/INV-20251115-007',
    paymentDate: '2025-11-15 16:00',
    zaraOrderNumber: 'ZARA-20251116-003',
    zaraTrackingNumber: 'ZT-20251117-GHI789',
    procuredDate: '2025-11-16 11:00',
    receivedDate: '2025-11-18 15:30',
    warehouseReceiveDate: '2025-11-17 16:00', // Warehouse receive date
    receivedImages: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400'
    ],
    weight: '1.8kg',
    dimensions: '40x30x20cm',
    packageCount: 1,
    shippedDate: '2025-11-19 10:00',
    trackingNumber: 'AZ-LOC-20251119-001', // Local tracking number
    internationalTrackingNumber: 'AZ-INT-20251119-001',
    carrier: 'DHL Express',
    trackingHistory: [
      {
        time: '2025-11-19 10:00',
        location: 'Baku, Azerbaijan - Buy4Me Warehouse',
        status: 'Shipped',
        description: 'Package shipped from warehouse'
      },
      {
        time: '2025-11-19 15:30',
        location: 'Baku, Azerbaijan - DHL Distribution Center',
        status: 'In Transit',
        description: 'Package arrived at logistics center'
      },
      {
        time: '2025-11-20 09:00',
        location: 'Baku, Azerbaijan - Delivery Station',
        status: 'Out for Delivery',
        description: 'Courier is delivering'
      }
    ],
    shippingAddress: {
      name: 'Zhou Ba',
      phone: '+994 50 678 9012',
      address: '45 Peace Street, Narimanov District, Baku, Azerbaijan'
    }
  },
  // Delivered orders
  {
    id: '7',
    orderNumber: 'B4M-20251110-002',
    customerName: 'Qian Jiu',
    customerEmail: 'qian.jiu@example.com',
    createTime: '2025-11-10 14:20',
    submitDate: '2025-11-10 14:20', // Alias for createTime for backwards compatibility
    status: 'delivered',
    productLink: 'https://www.zara.com/az/en/shirt-p44556677.html',
    productName: 'Zara Shirt',
    quantity: 2,
    size: 'L',
    color: 'White',
    reviewedDate: '2025-11-10 15:00',
    invoiceNumber: 'INV-20251110-002',
    invoiceAmount: 79.99,
    totalAmount: 79.99, // Alias for invoiceAmount for backwards compatibility
    paymentLink: 'https://buy4me.az/pay/INV-20251110-002',
    paymentDate: '2025-11-10 18:30',
    zaraOrderNumber: 'ZARA-20251111-004',
    zaraTrackingNumber: 'ZT-20251112-JKL012',
    procuredDate: '2025-11-11 10:00',
    receivedDate: '2025-11-13 16:00',
    warehouseReceiveDate: '2025-11-12 14:00', // Warehouse receive date
    receivedImages: [
      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=400',
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400'
    ],
    weight: '0.8kg',
    dimensions: '30x25x10cm',
    packageCount: 1,
    shippedDate: '2025-11-14 09:00',
    trackingNumber: 'AZ-LOC-20251114-002', // Local tracking number
    internationalTrackingNumber: 'AZ-INT-20251114-002',
    carrier: 'FedEx',
    deliveredDate: '2025-11-16 14:30',
    trackingHistory: [
      {
        time: '2025-11-14 09:00',
        location: 'Baku, Azerbaijan - Buy4Me Warehouse',
        status: 'Shipped',
        description: 'Package shipped from warehouse'
      },
      {
        time: '2025-11-14 14:00',
        location: 'Baku, Azerbaijan - FedEx Distribution Center',
        status: 'In Transit',
        description: 'Package arrived at logistics center'
      },
      {
        time: '2025-11-15 08:30',
        location: 'Baku, Azerbaijan - Delivery Station',
        status: 'In Transit',
        description: 'Package arrived at delivery station'
      },
      {
        time: '2025-11-16 10:00',
        location: 'Baku, Azerbaijan - Nasimi District',
        status: 'Out for Delivery',
        description: 'Courier is delivering'
      },
      {
        time: '2025-11-16 14:30',
        location: 'Baku, Azerbaijan - Nasimi District',
        status: 'Delivered',
        description: 'Package signed by recipient'
      }
    ],
    shippingAddress: {
      name: 'Qian Jiu',
      phone: '+994 50 789 0123',
      address: '56 Culture Street, Nasimi District, Baku, Azerbaijan'
    },
    customerId: 'CUST-003'
  }
];

export const mockCustomers: Customer[] = [
  {
    id: '1',
    name: 'Zhang San',
    email: 'zhang@example.com',
    phone: '+994 50 123 4567',
    registeredDate: '2025-10-15',
    totalOrders: 5,
    totalSpent: 650.50,
    status: 'active',
    addresses: [
      {
        id: '1',
        name: 'Zhang San',
        phone: '+994 50 123 4567',
        address: '123 28 May Street, Nasimi District, Baku, Azerbaijan',
        isDefault: true
      }
    ]
  },
  {
    id: '2',
    name: 'Li Si',
    email: 'li@example.com',
    phone: '+994 50 234 5678',
    registeredDate: '2025-10-20',
    totalOrders: 3,
    totalSpent: 420.30,
    status: 'active',
    addresses: [
      {
        id: '2',
        name: 'Li Si',
        phone: '+994 50 234 5678',
        address: '456 Nobel Avenue, Khatai District, Baku, Azerbaijan',
        isDefault: true
      }
    ]
  },
  {
    id: '3',
    name: 'Wang Wu',
    email: 'wang@example.com',
    phone: '+994 50 345 6789',
    registeredDate: '2025-11-01',
    totalOrders: 2,
    totalSpent: 180.50,
    status: 'active',
    addresses: [
      {
        id: '3',
        name: 'Wang Wu',
        phone: '+994 50 345 6789',
        address: '789 Seaside Boulevard, Sabail District, Baku, Azerbaijan',
        isDefault: true
      }
    ]
  },
  {
    id: '4',
    name: 'Zhao Liu',
    email: 'zhao@example.com',
    phone: '+994 50 456 7890',
    registeredDate: '2025-11-10',
    totalOrders: 1,
    totalSpent: 119.99,
    status: 'frozen',
    addresses: [
      {
        id: '4',
        name: 'Zhao Liu',
        phone: '+994 50 456 7890',
        address: '321 Freedom Street, Binagadi District, Baku, Azerbaijan',
        isDefault: true
      }
    ]
  }
];

export const mockBillingRecords: BillingRecord[] = [
  {
    id: '1',
    type: 'additional',
    customerName: 'Zhang San',
    orderNumber: 'ORD-2025-001',
    amount: 15.50,
    reason: 'Actual shipping cost higher than estimated',
    status: 'pending',
    createTime: '2025-11-21 10:00'
  },
  {
    id: '2',
    type: 'refund',
    customerName: 'Sun Qi',
    orderNumber: 'ORD-2025-005',
    amount: 159.99,
    reason: 'Order cancellation refund',
    status: 'completed',
    createTime: '2025-11-21 12:00'
  },
  {
    id: '3',
    type: 'settlement',
    customerName: 'Li Si',
    orderNumber: 'ORD-2025-002',
    amount: 45.99,
    reason: 'Settlement with warehouse',
    status: 'completed',
    createTime: '2025-11-20 15:00'
  }
];