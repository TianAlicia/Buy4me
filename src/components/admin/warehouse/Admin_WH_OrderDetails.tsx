import { useState, useEffect } from 'react';
import { mockAdminOrders, AdminOrder } from '../mockData';
import { Card } from '../../ui/card';
import { Button } from '../../ui/button';
import { Input } from '../../ui/input';
import { Label } from '../../ui/label';
import { Badge } from '../../ui/badge';
import { Separator } from '../../ui/separator';
import { ArrowLeft, Package, User, MapPin, Upload, X, Save } from 'lucide-react';
import { ImageWithFallback } from '../../figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';

type Admin_WH_OrderDetailsProps = {
  orderId: string;
  onBack: () => void;
};

export function Admin_WH_OrderDetails({ orderId, onBack }: Admin_WH_OrderDetailsProps) {
  const [order, setOrder] = useState<AdminOrder | null>(null);
  const [packageCount, setPackageCount] = useState(1);
  const [weight, setWeight] = useState('');
  const [dimensions, setDimensions] = useState('');
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const foundOrder = mockAdminOrders.find(o => o.id === orderId);
    if (foundOrder) {
      setOrder(foundOrder);
      if (foundOrder.receivedImages) {
        setUploadedImages(foundOrder.receivedImages);
      }
      if (foundOrder.packageCount) {
        setPackageCount(foundOrder.packageCount);
      }
      if (foundOrder.weight) {
        setWeight(foundOrder.weight);
      }
      if (foundOrder.dimensions) {
        setDimensions(foundOrder.dimensions);
      }
    }
  }, [orderId]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      Array.from(files).forEach((file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setUploadedImages(prev => [...prev, reader.result as string]);
        };
        reader.readAsDataURL(file);
      });
      toast.success(`Uploaded ${files.length} images`);
    }
  };

  const handleRemoveImage = (index: number) => {
    setUploadedImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleConfirmReceipt = () => {
    if (uploadedImages.length === 0) {
      toast.error('Please upload at least one photo');
      return;
    }

    if (!weight || !dimensions) {
      toast.error('Please fill in parcel weight and dimensions');
      return;
    }

    setIsSubmitting(true);
    
    // Mock API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success('Receipt confirmed! Photos uploaded');
      
      // Update order status
      if (order) {
        setOrder({
          ...order,
          status: 'received',
          receivedDate: new Date().toLocaleString('en-US'),
          receivedImages: uploadedImages,
          packageCount,
          weight,
          dimensions
        });
      }
    }, 1000);
  };

  const handleMarkAsShipped = () => {
    setIsSubmitting(true);
    
    // Mock API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success('Marked as shipped');
      onBack();
    }, 1000);
  };

  if (!order) {
    return (
      <div className="p-8">
        <p className="text-gray-500">Order not found</p>
      </div>
    );
  }

  const isReceived = order.receivedDate && order.status === 'received';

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
            order.status === 'received' ? 'bg-blue-100 text-blue-800 border-blue-200' :
            order.status === 'procured' ? 'bg-yellow-100 text-yellow-800 border-yellow-200' :
            'bg-gray-100 text-gray-800 border-gray-200'
          }>
            {order.status === 'received' ? 'Received' : order.status === 'procured' ? 'Pending Receipt' : order.status}
          </Badge>
        </div>
        <p className="text-gray-600 text-sm sm:text-base">Order Time: {order.createTime}</p>
      </div>

      <div className="grid gap-4 sm:gap-6">
        {/* Order Info */}
        <Card className="p-4 sm:p-6">
          <div className="flex items-center gap-2 mb-4">
            <Package className="size-5 text-blue-600" />
            <h2 className="text-gray-900">Order Information</h2>
          </div>

          <div className="space-y-3 text-sm sm:text-base">
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <p className="text-gray-500 mb-1">Customer Name</p>
                <p className="text-gray-900">{order.customerName}</p>
              </div>
              <div>
                <p className="text-gray-500 mb-1">Product Name</p>
                <p className="text-gray-900">{order.productName}</p>
              </div>
              {order.customerId && (
                <div>
                  <p className="text-gray-500 mb-1">Customer ID</p>
                  <p className="text-gray-900">{order.customerId}</p>
                </div>
              )}
              {order.deliveryCompany && (
                <div>
                  <p className="text-gray-500 mb-1">Specified Delivery Company</p>
                  <p className="text-gray-900">{order.deliveryCompany}</p>
                </div>
              )}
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
              {order.zaraOrderNumber && (
                <div>
                  <p className="text-gray-500 mb-1">Zara Order Number</p>
                  <p className="text-gray-900 break-all">{order.zaraOrderNumber}</p>
                </div>
              )}
              {order.zaraTrackingNumber && (
                <div>
                  <p className="text-gray-500 mb-1">Zara Tracking Number</p>
                  <p className="text-gray-900 break-all">{order.zaraTrackingNumber}</p>
                </div>
              )}
            </div>
          </div>
        </Card>

        {/* Customer Address */}
        <Card className="p-4 sm:p-6">
          <div className="flex items-center gap-2 mb-4">
            <MapPin className="size-5 text-blue-600" />
            <h2 className="text-gray-900">Shipping Address</h2>
          </div>

          <div className="space-y-2 text-sm sm:text-base text-gray-600">
            <p><span className="text-gray-900">Recipient:</span> {order.shippingAddress.name}</p>
            <p className="break-all"><span className="text-gray-900">Phone:</span> {order.shippingAddress.phone}</p>
            <p className="break-words"><span className="text-gray-900">Address:</span> {order.shippingAddress.address}</p>
          </div>
        </Card>

        {/* Receipt Form (for pending orders) */}
        {!isReceived && (
          <Card className="p-4 sm:p-6">
            <div className="flex items-center gap-2 mb-4">
              <Upload className="size-5 text-blue-600" />
              <h2 className="text-gray-900">Receipt Registration</h2>
            </div>

            <div className="space-y-4">
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="packageCount">Package Count *</Label>
                  <Input
                    id="packageCount"
                    type="number"
                    min="1"
                    value={packageCount}
                    onChange={(e) => setPackageCount(parseInt(e.target.value) || 1)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="weight">Weight *</Label>
                  <Input
                    id="weight"
                    type="text"
                    placeholder="e.g., 1.2kg"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dimensions">Dimensions *</Label>
                  <Input
                    id="dimensions"
                    type="text"
                    placeholder="e.g., 30×25×10cm"
                    value={dimensions}
                    onChange={(e) => setDimensions(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Upload Parcel Photos *</Label>
                <p className="text-xs text-gray-500 mb-2">
                  Please upload clear photos of the parcel for customer viewing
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

                {uploadedImages.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
                    {uploadedImages.map((img, index) => (
                      <div key={index} className="relative group">
                        <ImageWithFallback
                          src={img}
                          alt={`Parcel Photo ${index + 1}`}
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

              <Button
                onClick={handleConfirmReceipt}
                disabled={isSubmitting}
                className="w-full sm:w-auto"
              >
                <Save className="size-4 mr-2" />
                Confirm Receipt & Upload Photos
              </Button>
            </div>
          </Card>
        )}

        {/* Received Images (for received orders) */}
        {isReceived && order.receivedImages && (
          <Card className="p-4 sm:p-6">
            <h2 className="text-gray-900 mb-4">Parcel Photos</h2>

            <div className="space-y-4">
              <div className="grid sm:grid-cols-3 gap-4 text-sm">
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

              <Separator />

              <div className="flex gap-3">
                <Button
                  onClick={handleMarkAsShipped}
                  disabled={isSubmitting}
                  className="flex-1 sm:flex-none"
                >
                  Mark as Shipped
                </Button>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}