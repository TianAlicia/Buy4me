import { useState, useEffect } from 'react';
import { mockAdminOrders, AdminOrder } from '../mockData';
import { Card } from '../../ui/card';
import { Button } from '../../ui/button';
import { Input } from '../../ui/input';
import { Label } from '../../ui/label';
import { Textarea } from '../../ui/textarea';
import { Badge } from '../../ui/badge';
import { Separator } from '../../ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';
import { ArrowLeft, Package, User, MapPin, ShoppingCart, Save, Truck, Image as ImageIcon, Upload, X, AlertTriangle, FileText, CheckCircle2, Edit, CheckCircle } from 'lucide-react';
import { ImageWithFallback } from '../../figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';

type Admin_B4M_OrderDetailsProps = {
  orderId: string;
  onBack: () => void;
};

const specialStatusConfig = {
  out_of_stock: { label: 'Out of Stock', color: 'bg-red-100 text-red-800 border-red-200' },
  price_changed: { label: 'Price Changed', color: 'bg-orange-100 text-orange-800 border-orange-200' },
  need_confirmation: { label: 'Need Confirmation', color: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
  other: { label: 'Other Issue', color: 'bg-gray-100 text-gray-800 border-gray-200' }
};

export function Admin_B4M_OrderDetails({ orderId, onBack }: Admin_B4M_OrderDetailsProps) {
  const [order, setOrder] = useState<AdminOrder | null>(null);
  
  // Review states
  const [invoiceAmount, setInvoiceAmount] = useState('');
  const [adminNotes, setAdminNotes] = useState('');
  
  // Procurement states
  const [zaraOrderNumber, setZaraOrderNumber] = useState('');
  const [zaraTrackingNumber, setZaraTrackingNumber] = useState('');
  const [purchaseProofImages, setPurchaseProofImages] = useState<string[]>([]);
  const [specialStatus, setSpecialStatus] = useState<string>('none');
  const [specialNote, setSpecialNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Address editing states
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [addressName, setAddressName] = useState('');
  const [addressPhone, setAddressPhone] = useState('');
  const [addressDetail, setAddressDetail] = useState('');

  useEffect(() => {
    const foundOrder = mockAdminOrders.find(o => o.id === orderId);
    if (foundOrder) {
      setOrder(foundOrder);
      if (foundOrder.invoiceAmount) {
        setInvoiceAmount(foundOrder.invoiceAmount.toString());
      }
      if (foundOrder.zaraOrderNumber) {
        setZaraOrderNumber(foundOrder.zaraOrderNumber);
      }
      if (foundOrder.zaraTrackingNumber) {
        setZaraTrackingNumber(foundOrder.zaraTrackingNumber);
      }
      if (foundOrder.purchaseProofImages) {
        setPurchaseProofImages(foundOrder.purchaseProofImages);
      }
      if (foundOrder.specialStatus) {
        setSpecialStatus(foundOrder.specialStatus);
      }
      if (foundOrder.specialNote) {
        setSpecialNote(foundOrder.specialNote);
      }
      if (foundOrder.shippingAddress) {
        setAddressName(foundOrder.shippingAddress.name);
        setAddressPhone(foundOrder.shippingAddress.phone);
        setAddressDetail(foundOrder.shippingAddress.address);
      }
    }
  }, [orderId]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      Array.from(files).forEach((file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPurchaseProofImages(prev => [...prev, reader.result as string]);
        };
        reader.readAsDataURL(file);
      });
      toast.success(`Uploaded ${files.length} purchase proof images`);
    }
  };

  const handleRemoveImage = (index: number) => {
    setPurchaseProofImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleApproveOrder = () => {
    if (!invoiceAmount || parseFloat(invoiceAmount) <= 0) {
      toast.error('Please enter a valid payment amount');
      return;
    }

    setIsSubmitting(true);

    // Mock API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success('Order reviewed, invoice generated and sent to customer');
      
      // Update order
      if (order) {
        const invoiceNumber = `INV-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${order.orderNumber.slice(-3)}`;
        setOrder({
          ...order,
          status: 'invoice_generated',
          invoiceAmount: parseFloat(invoiceAmount),
          invoiceNumber,
          reviewedDate: new Date().toLocaleString('zh-CN'),
          paymentLink: `https://buy4me.az/pay/${invoiceNumber}`,
          adminNotes: adminNotes || undefined
        });
      }
    }, 1000);
  };

  const handleMarkAsProcured = () => {
    if (!zaraOrderNumber || !zaraTrackingNumber) {
      toast.error('Please enter Zara order number and tracking number');
      return;
    }

    if (specialStatus !== 'none' && !specialNote) {
      toast.error('Please enter special situation notes');
      return;
    }

    setIsSubmitting(true);

    // Mock API call
    setTimeout(() => {
      setIsSubmitting(false);
      
      if (specialStatus !== 'none') {
        toast.success('Order marked as special status, please contact customer promptly');
      } else {
        toast.success('Marked as procured, warehouse will be notified');
      }
      
      // Update order
      if (order) {
        setOrder({
          ...order,
          status: specialStatus === 'none' ? 'procured' : order.status,
          zaraOrderNumber,
          zaraTrackingNumber,
          purchaseProofImages: purchaseProofImages.length > 0 ? purchaseProofImages : undefined,
          procuredDate: specialStatus === 'none' ? new Date().toLocaleString('zh-CN') : undefined,
          specialStatus: specialStatus !== 'none' ? specialStatus as any : undefined,
          specialNote: specialStatus !== 'none' ? specialNote : undefined
        });
      }
    }, 1000);
  };

  const handleClearSpecialStatus = () => {
    setSpecialStatus('none');
    setSpecialNote('');
    toast.success('Special status cleared');
  };

  const handleEditAddress = () => {
    setIsEditingAddress(true);
  };

  const handleCancelEditAddress = () => {
    if (order) {
      setAddressName(order.shippingAddress.name);
      setAddressPhone(order.shippingAddress.phone);
      setAddressDetail(order.shippingAddress.address);
    }
    setIsEditingAddress(false);
  };

  const handleSaveAddress = () => {
    if (!addressName.trim() || !addressPhone.trim() || !addressDetail.trim()) {
      toast.error('Please fill in complete address information');
      return;
    }

    setIsSubmitting(true);

    // Mock API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success('Address updated');
      
      // Update order
      if (order) {
        setOrder({
          ...order,
          shippingAddress: {
            name: addressName,
            phone: addressPhone,
            address: addressDetail
          }
        });
      }
      setIsEditingAddress(false);
    }, 500);
  };

  if (!order) {
    return (
      <div className="p-8">
        <p className="text-gray-500">Order not found</p>
      </div>
    );
  }

  const isPending = order.status === 'submitted' || order.status === 'invoice_generated' || order.status === 'paid';
  const isProcured = order.procuredDate !== undefined;
  const hasSpecialStatus = order.specialStatus !== undefined;
  
  // Determine which actions to show
  const isAwaitingReview = order.status === 'submitted';
  const isAwaitingProcurement = order.status === 'paid';

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <Button onClick={onBack} variant="ghost" className="mb-4 sm:mb-6 -ml-2">
        <ArrowLeft className="size-4 mr-2" />
        Back to List
      </Button>

      <div className="mb-4 sm:mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-2">
          <h1 className="text-gray-900">{order.orderNumber}</h1>
          <Badge className={
            isPending ? 'bg-yellow-100 text-yellow-800 border-yellow-200' :
            'bg-green-100 text-green-800 border-green-200'
          }>
            {isPending ? 'Pending Procurement' : 'Procured'}
          </Badge>
          {hasSpecialStatus && order.specialStatus && (
            <Badge className={specialStatusConfig[order.specialStatus].color}>
              <AlertTriangle className="size-3 mr-1" />
              {specialStatusConfig[order.specialStatus].label}
            </Badge>
          )}
          {order.receivedDate && (
            <Badge className="bg-blue-100 text-blue-800 border-blue-200">
              Received at Warehouse
            </Badge>
          )}
        </div>
        <p className="text-gray-600 text-sm sm:text-base">Order Time: {order.createTime}</p>
      </div>

      <div className="grid gap-4 sm:gap-6">
        {/* Special Status Alert */}
        {hasSpecialStatus && order.specialNote && (
          <Card className="p-4 sm:p-6 border-orange-200 bg-orange-50">
            <div className="flex items-start gap-3">
              <AlertTriangle className="size-5 text-orange-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h3 className="text-orange-900 mb-2">Special Order Situation</h3>
                <p className="text-orange-800 text-sm mb-3">{order.specialNote}</p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleClearSpecialStatus}
                  className="border-orange-300 text-orange-700 hover:bg-orange-100"
                >
                  Clear Special Status
                </Button>
              </div>
            </div>
          </Card>
        )}

        {/* Customer Info */}
        <Card className="p-4 sm:p-6">
          <div className="flex items-center gap-2 mb-4">
            <User className="size-5 text-blue-600" />
            <h2 className="text-gray-900">Customer Information</h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-3 text-sm sm:text-base">
            <div>
              <p className="text-gray-500 mb-1">Customer Name</p>
              <p className="text-gray-900">{order.customerName}</p>
            </div>
            <div>
              <p className="text-gray-500 mb-1">Contact Email</p>
              <p className="text-gray-900 break-all">{order.customerEmail}</p>
            </div>
            {order.deliveryCompany && (
              <div>
                <p className="text-gray-500 mb-1">Specified Delivery Company</p>
                <p className="text-gray-900">{order.deliveryCompany}</p>
              </div>
            )}
            {order.customerId && (
              <div>
                <p className="text-gray-500 mb-1">Customer ID</p>
                <p className="text-gray-900">{order.customerId}</p>
              </div>
            )}
          </div>
        </Card>

        {/* Order Details */}
        <Card className="p-4 sm:p-6">
          <div className="flex items-center gap-2 mb-4">
            <Package className="size-5 text-blue-600" />
            <h2 className="text-gray-900">Order Details</h2>
          </div>

          <div className="space-y-3 text-sm sm:text-base">
            <div>
              <p className="text-gray-500 mb-1">Product Link</p>
              <a
                href={order.productLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline break-all"
              >
                {order.productLink}
              </a>
            </div>

            <div className="grid sm:grid-cols-3 gap-3">
              <div>
                <p className="text-gray-500 mb-1">Product Name</p>
                <p className="text-gray-900">{order.productName}</p>
              </div>
              <div>
                <p className="text-gray-500 mb-1">Quantity</p>
                <p className="text-gray-900">{order.quantity}</p>
              </div>
              <div>
                <p className="text-gray-500 mb-1">Customer Estimated Price</p>
                <p className="text-gray-600">${order.estimatedPrice ? order.estimatedPrice.toFixed(2) : 'Not provided'}</p>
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
              {order.invoiceAmount && (
                <div>
                  <p className="text-gray-500 mb-1">Actual Payment Amount</p>
                  <p className="text-green-600 font-medium">${order.invoiceAmount.toFixed(2)}</p>
                </div>
              )}
            </div>

            {order.notes && (
              <div>
                <p className="text-gray-500 mb-1">Customer Notes</p>
                <p className="text-gray-900">{order.notes}</p>
              </div>
            )}
          </div>
        </Card>

        {/* Shipping Address */}
        <Card className="p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <MapPin className="size-5 text-blue-600" />
              <h2 className="text-gray-900">Shipping Address</h2>
            </div>
            {!isEditingAddress && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleEditAddress}
              >
                <Edit className="size-4 mr-2" />
                Edit Address
              </Button>
            )}
          </div>

          {!isEditingAddress ? (
            <div className="space-y-2 text-sm sm:text-base text-gray-600">
              <p><span className="text-gray-900">Recipient:</span> {order.shippingAddress.name}</p>
              <p className="break-all"><span className="text-gray-900">Phone:</span> {order.shippingAddress.phone}</p>
              <p className="break-words"><span className="text-gray-900">Address:</span> {order.shippingAddress.address}</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="addressName">Recipient Name *</Label>
                <Input
                  id="addressName"
                  type="text"
                  placeholder="e.g., John Doe"
                  value={addressName}
                  onChange={(e) => setAddressName(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="addressPhone">Contact Phone *</Label>
                <Input
                  id="addressPhone"
                  type="tel"
                  placeholder="e.g., +994 XX XXX XX XX"
                  value={addressPhone}
                  onChange={(e) => setAddressPhone(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="addressDetail">Detailed Address *</Label>
                <Textarea
                  id="addressDetail"
                  value={addressDetail}
                  onChange={(e) => setAddressDetail(e.target.value)}
                  placeholder="e.g., Baku, Nasimi District, Street Name, Building Number, Apt Number"
                  rows={3}
                />
              </div>

              <Separator />

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCancelEditAddress}
                  disabled={isSubmitting}
                >
                  <X className="size-4 mr-2" />
                  Cancel
                </Button>
                <Button
                  onClick={handleSaveAddress}
                  disabled={isSubmitting}
                  size="sm"
                >
                  <CheckCircle className="size-4 mr-2" />
                  {isSubmitting ? 'Saving...' : 'Save Address'}
                </Button>
              </div>
            </div>
          )}
        </Card>

        {/* Review Form (for submitted orders) */}
        {isAwaitingReview && (
          <Card className="p-4 sm:p-6 border-2 border-blue-200">
            <div className="flex items-center gap-2 mb-4">
              <FileText className="size-5 text-blue-600" />
              <h2 className="text-gray-900">Review Order</h2>
            </div>

            <div className="space-y-4">
              <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-900">
                  After reviewing the order, an invoice and payment link will be generated and automatically sent to the customer
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="invoiceAmount">Payment Amount After Review (USD) *</Label>
                <Input
                  id="invoiceAmount"
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="e.g., 89.99"
                  value={invoiceAmount}
                  onChange={(e) => setInvoiceAmount(e.target.value)}
                  className="text-lg"
                />
                <p className="text-xs text-gray-500">
                  {order.estimatedPrice && invoiceAmount && parseFloat(invoiceAmount) > 0 && (
                    <span className={parseFloat(invoiceAmount) > order.estimatedPrice ? 'text-orange-600' : 'text-green-600'}>
                      {parseFloat(invoiceAmount) > order.estimatedPrice 
                        ? `$${(parseFloat(invoiceAmount) - order.estimatedPrice).toFixed(2)} higher than customer estimate`
                        : `$${(order.estimatedPrice - parseFloat(invoiceAmount)).toFixed(2)} lower than customer estimate`
                      }
                    </span>
                  )}
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="adminNotes">Review Notes (Optional)</Label>
                <Textarea
                  id="adminNotes"
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  placeholder="If there are price differences or other content that needs to be explained to the customer, please fill in here..."
                  rows={3}
                />
                <p className="text-xs text-gray-500">
                  This note will be sent to the customer along with the invoice
                </p>
              </div>

              <Separator />

              <Button
                onClick={handleApproveOrder}
                disabled={isSubmitting}
                className="w-full sm:w-auto"
                size="lg"
              >
                <CheckCircle2 className="size-4 mr-2" />
                {isSubmitting ? 'Generating...' : 'Approve & Generate Invoice'}
              </Button>
            </div>
          </Card>
        )}

        {/* Procurement Form (for paid orders) */}
        {isAwaitingProcurement && (
          <>
            <Card className="p-4 sm:p-6">
              <div className="flex items-center gap-2 mb-4">
                <ShoppingCart className="size-5 text-blue-600" />
                <h2 className="text-gray-900">Procurement Operation</h2>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="zaraOrderNumber">Zara Order Number *</Label>
                  <Input
                    id="zaraOrderNumber"
                    type="text"
                    placeholder="e.g., ZARA-20251120-001"
                    value={zaraOrderNumber}
                    onChange={(e) => setZaraOrderNumber(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="zaraTrackingNumber">Zara Tracking Number *</Label>
                  <Input
                    id="zaraTrackingNumber"
                    type="text"
                    placeholder="e.g., ZT-20251121-ABC123"
                    value={zaraTrackingNumber}
                    onChange={(e) => setZaraTrackingNumber(e.target.value)}
                  />
                  <p className="text-xs text-gray-500">
                    Warehouse will track the parcel using this tracking number
                  </p>
                </div>

                {/* Upload Purchase Proof */}
                <div className="space-y-2">
                  <Label>Upload Purchase Proof (Optional)</Label>
                  <p className="text-xs text-gray-500 mb-2">
                    Upload order screenshots, payment receipts, etc., for future reference
                  </p>
                  
                  <label className="block">
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                    <Button type="button" variant="outline" className="w-full sm:w-auto" asChild>
                      <span>
                        <Upload className="size-4 mr-2" />
                        Select Images
                      </span>
                    </Button>
                  </label>

                  {purchaseProofImages.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
                      {purchaseProofImages.map((img, index) => (
                        <div key={index} className="relative group">
                          <ImageWithFallback
                            src={img}
                            alt={`Purchase Proof ${index + 1}`}
                            className="w-full h-32 object-cover rounded-lg border border-gray-200"
                          />
                          <button
                            type="button"
                            onClick={() => handleRemoveImage(index)}
                            className="absolute top-2 right-2 bg-red-600 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <X className="size-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <Separator />

                {/* Special Status */}
                <div className="space-y-2">
                  <Label htmlFor="specialStatus">Special Order Status</Label>
                  <Select value={specialStatus} onValueChange={setSpecialStatus}>
                    <SelectTrigger id="specialStatus">
                      <SelectValue placeholder="Select Special Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">No Special Situation (Normal Procurement)</SelectItem>
                      <SelectItem value="out_of_stock">Out of Stock</SelectItem>
                      <SelectItem value="price_changed">Price Changed</SelectItem>
                      <SelectItem value="need_confirmation">Need Customer Confirmation</SelectItem>
                      <SelectItem value="other">Other Issue</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-gray-500">
                    If encountering out of stock, price changes, etc., please select the corresponding special status
                  </p>
                </div>

                {specialStatus !== 'none' && (
                  <div className="space-y-2 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                    <Label htmlFor="specialNote">Special Situation Notes *</Label>
                    <Textarea
                      id="specialNote"
                      value={specialNote}
                      onChange={(e) => setSpecialNote(e.target.value)}
                      placeholder="Please describe the issue in detail, e.g., Product out of stock, expected to arrive in 7 days; or: Price increased from $89.99 to $99.99, need customer confirmation to continue purchase..."
                      rows={4}
                      className="bg-white"
                    />
                    <p className="text-xs text-yellow-700">
                      <AlertTriangle className="size-3 inline mr-1" />
                      After marking as special status, the order will not automatically flow to the warehouse, special situation needs to be handled first
                    </p>
                  </div>
                )}

                <Button
                  onClick={handleMarkAsProcured}
                  disabled={isSubmitting}
                  className="w-full sm:w-auto"
                >
                  <Save className="size-4 mr-2" />
                  {specialStatus === 'none' ? 'Mark as Procured & Notify Warehouse' : 'Mark as Special Order'}
                </Button>
              </div>
            </Card>
          </>
        )}

        {/* Procurement Info (for procured orders) */}
        {isProcured && (
          <Card className="p-4 sm:p-6">
            <div className="flex items-center gap-2 mb-4">
              <ShoppingCart className="size-5 text-green-600" />
              <h2 className="text-gray-900">Procurement Information</h2>
            </div>

            <div className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-3 text-sm sm:text-base">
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

              {/* Purchase Proof Images */}
              {order.purchaseProofImages && order.purchaseProofImages.length > 0 && (
                <div>
                  <Separator className="my-4" />
                  <p className="text-gray-900 mb-3">Purchase Proof</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {order.purchaseProofImages.map((img, index) => (
                      <ImageWithFallback
                        key={index}
                        src={img}
                        alt={`Purchase Proof ${index + 1}`}
                        className="w-full h-32 object-cover rounded-lg border border-gray-200 cursor-pointer hover:opacity-80 transition-opacity"
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </Card>
        )}

        {/* Warehouse Receipt (if received) */}
        {order.receivedDate && order.receivedImages && (
          <Card className="p-4 sm:p-6">
            <div className="flex items-center gap-2 mb-4">
              <ImageIcon className="size-5 text-blue-600" />
              <h2 className="text-gray-900">Warehouse Receipt Photos</h2>
            </div>

            <div className="space-y-4">
              <div className="grid sm:grid-cols-3 gap-3 text-sm">
                <div>
                  <p className="text-gray-500 mb-1">Receive Time</p>
                  <p className="text-gray-900">{order.receivedDate}</p>
                </div>
                <div>
                  <p className="text-gray-500 mb-1">Parcel Weight</p>
                  <p className="text-gray-900">{order.weight}</p>
                </div>
                <div>
                  <p className="text-gray-500 mb-1">Parcel Dimensions</p>
                  <p className="text-gray-900">{order.dimensions}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {order.receivedImages.map((img, index) => (
                  <ImageWithFallback
                    key={index}
                    src={img}
                    alt={`Parcel Photo ${index + 1}`}
                    className="w-full h-32 object-cover rounded-lg border border-gray-200"
                  />
                ))}
              </div>
            </div>
          </Card>
        )}

        {/* Shipping Info (if shipped) */}
        {order.shippedDate && (
          <Card className="p-4 sm:p-6">
            <div className="flex items-center gap-2 mb-4">
              <Truck className="size-5 text-green-600" />
              <h2 className="text-gray-900">Shipping Information</h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 text-sm sm:text-base">
              <div>
                <p className="text-gray-500 mb-1">Shipment Time</p>
                <p className="text-gray-900">{order.shippedDate}</p>
              </div>
              <div>
                <p className="text-gray-500 mb-1">Carrier</p>
                <p className="text-gray-900">{order.carrier}</p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-gray-500 mb-1">International Tracking Number</p>
                <p className="text-blue-600 break-all">{order.internationalTrackingNumber}</p>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}