import { useState, useEffect } from 'react';
import { User, OrderFormData } from '../App';
import { PublicHeader } from './PublicHeader';
import { PublicFooter } from './PublicFooter';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Upload, X, Link2, Package, MapPin, ArrowLeft, ArrowRight, Plus, Trash2, CheckCircle2, Truck, IdCard } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { ImageWithFallback } from './figma/ImageWithFallback';

// Mock saved addresses
const mockAddresses = [
  {
    id: '1',
    name: 'John Doe',
    phone: '+994 50 123 4567',
    address: '123 28 May Street, Nasimi District, Baku, Azerbaijan',
    isDefault: true
  },
  {
    id: '2',
    name: 'John Doe (Company)',
    phone: '+994 50 123 4567',
    address: '15th Floor, Business Center, Khatai District, Baku, Azerbaijan',
    isDefault: false
  }
];

type ProductItem = {
  id: string;
  productLink: string;
  productName?: string;
  size?: string;
  color?: string;
  quantity: number;
  estimatedPrice?: string;
  notes?: string;
  images?: string[];
};

type Frontend_SubmissionDetailsProps = {
  user: User;
  initialData: OrderFormData;
  onNavigate: (view: 'homepage' | 'help') => void;
  onSubmit: (data: OrderFormData) => void;
  onLogout: () => void;
};

export function Frontend_SubmissionDetails({
  user,
  initialData,
  onNavigate,
  onSubmit,
  onLogout
}: Frontend_SubmissionDetailsProps) {
  const [currentStep, setCurrentStep] = useState(1); // 1: Product Info, 2: Address Confirmation
  const [products, setProducts] = useState<ProductItem[]>([
    {
      id: '1',
      productLink: initialData.productLink,
      size: initialData.size || '',
      color: initialData.color || '',
      quantity: initialData.quantity || 1,
      estimatedPrice: '',
      notes: initialData.notes || '',
      images: initialData.images || []
    }
  ]);

  const [addresses] = useState(mockAddresses);
  const [selectedAddressId, setSelectedAddressId] = useState('1');
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [customAddress, setCustomAddress] = useState({
    name: '',
    phone: '',
    address: ''
  });
  const [deliveryCompany, setDeliveryCompany] = useState('');
  const [customerId, setCustomerId] = useState('');

  useEffect(() => {
    const defaultAddr = addresses.find(addr => addr.isDefault);
    if (defaultAddr) {
      setSelectedAddressId(defaultAddr.id);
      setCustomAddress({
        name: defaultAddr.name,
        phone: defaultAddr.phone,
        address: defaultAddr.address
      });
    }
  }, [addresses]);

  const handleAddProduct = () => {
    const newProduct: ProductItem = {
      id: Date.now().toString(),
      productLink: '',
      quantity: 1,
      estimatedPrice: '',
      images: []
    };
    setProducts([...products, newProduct]);
    toast.success('New order added');
  };

  const handleRemoveProduct = (id: string) => {
    if (products.length === 1) {
      toast.error('At least one product must remain');
      return;
    }
    setProducts(products.filter(p => p.id !== id));
    toast.success('Order removed');
  };

  const handleUpdateProduct = (id: string, field: keyof ProductItem, value: any) => {
    setProducts(products.map(p => 
      p.id === id ? { ...p, [field]: value } : p
    ));
  };

  const handleImageUpload = (productId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      Array.from(files).forEach((file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setProducts(products.map(p => 
            p.id === productId 
              ? { ...p, images: [...(p.images || []), reader.result as string] }
              : p
          ));
        };
        reader.readAsDataURL(file);
      });
      toast.success(`Uploaded ${files.length} image(s)`);
    }
  };

  const handleRemoveImage = (productId: string, imageIndex: number) => {
    setProducts(products.map(p => 
      p.id === productId 
        ? { ...p, images: (p.images || []).filter((_, i) => i !== imageIndex) }
        : p
    ));
  };

  const validateStep1 = () => {
    for (const product of products) {
      if (!product.productLink.trim()) {
        toast.error('Please fill in all product links');
        return false;
      }
      if (product.quantity < 1) {
        toast.error('Product quantity must be at least 1');
        return false;
      }
    }
    return true;
  };

  const handleNextStep = () => {
    if (currentStep === 1) {
      if (!validateStep1()) return;
      setCurrentStep(2);
      window.scrollTo(0, 0);
    }
  };

  const handlePrevStep = () => {
    if (currentStep === 2) {
      setCurrentStep(1);
      window.scrollTo(0, 0);
    }
  };

  const handleEditAddress = () => {
    setIsEditingAddress(true);
  };

  const handleSaveAddress = () => {
    if (!customAddress.name.trim() || !customAddress.phone.trim() || !customAddress.address.trim()) {
      toast.error('Please fill in complete address information');
      return;
    }
    setIsEditingAddress(false);
    toast.success('Address updated');
  };

  const handleUseDefaultAddress = () => {
    const selectedAddr = addresses.find(addr => addr.id === selectedAddressId);
    if (selectedAddr) {
      setCustomAddress({
        name: selectedAddr.name,
        phone: selectedAddr.phone,
        address: selectedAddr.address
      });
      setIsEditingAddress(false);
    }
  };

  const handleSubmit = () => {
    if (!customAddress.name.trim() || !customAddress.phone.trim() || !customAddress.address.trim()) {
      toast.error('Please confirm shipping address');
      return;
    }

    // Combine all products into order data (for now, just use first product)
    // In a real app, you might want to handle multiple products differently
    const firstProduct = products[0];
    
    const orderData: OrderFormData = {
      productLink: firstProduct.productLink,
      size: firstProduct.size || undefined,
      color: firstProduct.color || undefined,
      quantity: firstProduct.quantity,
      notes: products.map((p, i) => {
        let note = `Product ${i + 1}: ${p.productLink}`;
        if (p.estimatedPrice) note += ` | Estimated Price: ${p.estimatedPrice}`;
        if (p.size) note += ` | Size: ${p.size}`;
        if (p.color) note += ` | Color: ${p.color}`;
        if (p.notes) note += ` | Notes: ${p.notes}`;
        return note;
      }).join('\n\n'),
      images: products.flatMap(p => p.images || []),
      shippingAddress: customAddress,
      deliveryCompany: deliveryCompany || undefined,
      customerId: customerId || undefined
    };

    onSubmit(orderData);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader user={user} onNavigate={onNavigate} onLogout={onLogout} />

      <div className="flex-1 py-8 sm:py-12 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          {/* Header */}
          <div className="mb-6 sm:mb-8">
            <h1 className="text-gray-900 mb-2">Fill Order Information</h1>
            <p className="text-gray-600">Please carefully fill in product information and shipping address</p>
          </div>

          {/* Step Indicator */}
          <div className="mb-8">
            <div className="flex items-center justify-center">
              <div className="flex items-center gap-4">
                {/* Step 1 */}
                <div className="flex items-center gap-2">
                  <div className={`size-10 rounded-full flex items-center justify-center ${
                    currentStep >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    {currentStep > 1 ? <CheckCircle2 className="size-6" /> : '1'}
                  </div>
                  <span className={`hidden sm:inline ${currentStep >= 1 ? 'text-gray-900' : 'text-gray-500'}`}>
                    Product Info
                  </span>
                </div>

                {/* Arrow */}
                <ArrowRight className="size-5 text-gray-400" />

                {/* Step 2 */}
                <div className="flex items-center gap-2">
                  <div className={`size-10 rounded-full flex items-center justify-center ${
                    currentStep >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    2
                  </div>
                  <span className={`hidden sm:inline ${currentStep >= 2 ? 'text-gray-900' : 'text-gray-500'}`}>
                    Confirm Address
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Step 1: Product Information */}
          {currentStep === 1 && (
            <div className="space-y-6">
              {products.map((product, index) => (
                <Card key={product.id} className="p-4 sm:p-6 relative">
                  {/* Product Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Package className="size-5 text-blue-600" />
                      <h2 className="text-gray-900">Product {index + 1}</h2>
                    </div>
                    {products.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveProduct(product.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="size-4 mr-1" />
                        Delete
                      </Button>
                    )}
                  </div>

                  <div className="space-y-4">
                    {/* Product Link */}
                    <div className="space-y-2">
                      <Label htmlFor={`link-${product.id}`}>
                        Product Link *
                      </Label>
                      <div className="relative">
                        <Link2 className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-gray-400" />
                        <Input
                          id={`link-${product.id}`}
                          type="url"
                          value={product.productLink}
                          onChange={(e) => handleUpdateProduct(product.id, 'productLink', e.target.value)}
                          placeholder="https://www.zara.com/product/..."
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>

                    {/* Product Details Grid */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor={`price-${product.id}`}>Estimated Price</Label>
                        <Input
                          id={`price-${product.id}`}
                          type="text"
                          value={product.estimatedPrice || ''}
                          onChange={(e) => handleUpdateProduct(product.id, 'estimatedPrice', e.target.value)}
                          placeholder="e.g.: $99.99"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor={`size-${product.id}`}>Size</Label>
                        <Input
                          id={`size-${product.id}`}
                          type="text"
                          value={product.size || ''}
                          onChange={(e) => handleUpdateProduct(product.id, 'size', e.target.value)}
                          placeholder="e.g.: M, 42, XL"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor={`color-${product.id}`}>Color</Label>
                        <Input
                          id={`color-${product.id}`}
                          type="text"
                          value={product.color || ''}
                          onChange={(e) => handleUpdateProduct(product.id, 'color', e.target.value)}
                          placeholder="e.g.: Black, White"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor={`quantity-${product.id}`}>Quantity *</Label>
                        <Input
                          id={`quantity-${product.id}`}
                          type="number"
                          min="1"
                          value={product.quantity}
                          onChange={(e) => handleUpdateProduct(product.id, 'quantity', parseInt(e.target.value) || 1)}
                          required
                        />
                      </div>
                    </div>

                    {/* Notes */}
                    <div className="space-y-2">
                      <Label htmlFor={`notes-${product.id}`}>Special Requirements/Notes</Label>
                      <Textarea
                        id={`notes-${product.id}`}
                        value={product.notes || ''}
                        onChange={(e) => handleUpdateProduct(product.id, 'notes', e.target.value)}
                        placeholder="Please specify any special requirements here..."
                        rows={2}
                      />
                    </div>

                    {/* Image Upload */}
                    <div className="space-y-2">
                      <Label>Product Images (Optional)</Label>
                      <p className="text-xs text-gray-500 mb-2">
                        Recommended to upload product screenshots to prevent link expiration
                      </p>
                      
                      <label className="block">
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={(e) => handleImageUpload(product.id, e)}
                          className="hidden"
                        />
                        <Button type="button" variant="outline" size="sm" asChild>
                          <span>
                            <Upload className="size-4 mr-2" />
                            Select Images
                          </span>
                        </Button>
                      </label>

                      {product.images && product.images.length > 0 && (
                        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mt-3">
                          {product.images.map((img, imgIndex) => (
                            <div key={imgIndex} className="relative group">
                              <ImageWithFallback
                                src={img}
                                alt={`Product Image ${imgIndex + 1}`}
                                className="w-full h-20 object-cover rounded border border-gray-200"
                              />
                              <button
                                type="button"
                                onClick={() => handleRemoveImage(product.id, imgIndex)}
                                className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                <X className="size-3" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              ))}

              {/* Add New Product Button */}
              <Button
                type="button"
                variant="outline"
                onClick={handleAddProduct}
                className="w-full border-dashed border-2 h-12"
              >
                <Plus className="size-5 mr-2" />
                Add New Order
              </Button>

              {/* Navigation */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => onNavigate('homepage')}
                  className="flex-1"
                >
                  <ArrowLeft className="size-4 mr-2" />
                  Cancel
                </Button>
                <Button
                  type="button"
                  onClick={handleNextStep}
                  className="flex-1"
                >
                  Next: Confirm Address
                  <ArrowRight className="size-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Address Confirmation */}
          {currentStep === 2 && (
            <div className="space-y-6">
              {/* Delivery Company and Customer ID */}
              <Card className="p-4 sm:p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Truck className="size-5 text-blue-600" />
                  <h2 className="text-gray-900">Delivery Information</h2>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="deliveryCompany">
                      Delivery Company Name
                      <span className="text-gray-500 text-xs ml-2">(Optional)</span>
                    </Label>
                    <div className="relative">
                      <Truck className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-gray-400" />
                      <Input
                        id="deliveryCompany"
                        type="text"
                        value={deliveryCompany}
                        onChange={(e) => setDeliveryCompany(e.target.value)}
                        placeholder="e.g.: DHL, FedEx, UPS, etc."
                        className="pl-10"
                      />
                    </div>
                    <p className="text-xs text-gray-500">
                      If you have a preferred delivery company, please enter it here
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="customerId">
                      Customer ID
                      <span className="text-gray-500 text-xs ml-2">(Optional)</span>
                    </Label>
                    <div className="relative">
                      <IdCard className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-gray-400" />
                      <Input
                        id="customerId"
                        type="text"
                        value={customerId}
                        onChange={(e) => setCustomerId(e.target.value)}
                        placeholder="Enter your customer ID"
                        className="pl-10"
                      />
                    </div>
                    <p className="text-xs text-gray-500">
                      For quick identification and management of your orders
                    </p>
                  </div>
                </div>
              </Card>

              {/* Shipping Address */}
              <Card className="p-4 sm:p-6">
                <div className="flex items-center gap-2 mb-4">
                  <MapPin className="size-5 text-blue-600" />
                  <h2 className="text-gray-900">Shipping Address</h2>
                </div>

                {!isEditingAddress ? (
                  <>
                    {/* Display Address */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                      <div className="space-y-2 text-gray-700">
                        <p className="text-gray-900">
                          <span className="inline-block w-16">Recipient:</span>
                          <span>{customAddress.name}</span>
                        </p>
                        <p className="text-gray-900">
                          <span className="inline-block w-16">Phone:</span>
                          <span>{customAddress.phone}</span>
                        </p>
                        <p className="text-gray-900">
                          <span className="inline-block w-16">Address:</span>
                          <span>{customAddress.address}</span>
                        </p>
                      </div>
                    </div>

                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleEditAddress}
                      className="w-full sm:w-auto"
                    >
                      Edit Address
                    </Button>
                  </>
                ) : (
                  <>
                    {/* Edit Address Form */}
                    <div className="space-y-4 mb-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Recipient *</Label>
                        <Input
                          id="name"
                          type="text"
                          value={customAddress.name}
                          onChange={(e) => setCustomAddress({ ...customAddress, name: e.target.value })}
                          placeholder="Enter recipient name"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={customAddress.phone}
                          onChange={(e) => setCustomAddress({ ...customAddress, phone: e.target.value })}
                          placeholder="+994 50 123 4567"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="address">Detailed Address *</Label>
                        <Textarea
                          id="address"
                          value={customAddress.address}
                          onChange={(e) => setCustomAddress({ ...customAddress, address: e.target.value })}
                          placeholder="Enter detailed address"
                          rows={3}
                          required
                        />
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleUseDefaultAddress}
                      >
                        Use Default Address
                      </Button>
                      <Button
                        type="button"
                        onClick={handleSaveAddress}
                      >
                        Confirm Changes
                      </Button>
                    </div>
                  </>
                )}
              </Card>

              {/* Order Summary */}
              <Card className="p-4 sm:p-6">
                <h3 className="text-gray-900 mb-4">Order Summary</h3>
                <div className="space-y-3">
                  {products.map((product, index) => (
                    <div key={product.id} className="bg-gray-50 p-3 rounded-lg">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-gray-900 mb-1">Product {index + 1}</p>
                          <p className="text-xs text-gray-600 break-all mb-1">{product.productLink}</p>
                          <div className="flex flex-wrap gap-2 text-xs text-gray-600">
                            {product.estimatedPrice && (
                              <Badge variant="secondary" className="text-xs">
                                {product.estimatedPrice}
                              </Badge>
                            )}
                            {product.size && (
                              <Badge variant="secondary" className="text-xs">
                                {product.size}
                              </Badge>
                            )}
                            {product.color && (
                              <Badge variant="secondary" className="text-xs">
                                {product.color}
                              </Badge>
                            )}
                            <Badge variant="secondary" className="text-xs">
                              Qty: {product.quantity}
                            </Badge>
                          </div>
                        </div>
                        {product.images && product.images.length > 0 && (
                          <ImageWithFallback
                            src={product.images[0]}
                            alt="Product"
                            className="size-16 object-cover rounded flex-shrink-0"
                          />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Navigation */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handlePrevStep}
                  className="flex-1"
                >
                  <ArrowLeft className="size-4 mr-2" />
                  Previous
                </Button>
                <Button
                  type="button"
                  onClick={handleSubmit}
                  className="flex-1"
                >
                  Submit Order
                  <ArrowRight className="size-4 ml-2" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      <PublicFooter />
    </div>
  );
}