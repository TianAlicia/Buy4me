import { useState } from 'react';
import { User, OrderFormData } from '../App';
import { PublicHeader } from './PublicHeader';
import { PublicFooter } from './PublicFooter';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Separator } from './ui/separator';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { CreditCard, Wallet, Building2, Loader2, Package, MapPin } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

type Frontend_PaymentProps = {
  user: User;
  orderData: OrderFormData;
  onNavigate: (view: 'homepage' | 'submission') => void;
  onPaymentComplete: () => void;
  onLogout: () => void;
};

export function Frontend_Payment({
  user,
  orderData,
  onNavigate,
  onPaymentComplete,
  onLogout
}: Frontend_PaymentProps) {
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);

  // Mock pricing calculation
  const productPrice = 89.99; // Mock price
  const serviceFee = 15.00;
  const shippingFee = 25.00;
  const totalAmount = productPrice + serviceFee + shippingFee;

  const handlePayment = async () => {
    if (!paymentMethod) {
      toast.error('Please select a payment method');
      return;
    }

    setIsProcessing(true);

    // Mock payment processing
    setTimeout(() => {
      setIsProcessing(false);
      toast.success('Payment successful!');
      onPaymentComplete();
    }, 2000);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader user={user} onNavigate={onNavigate} onLogout={onLogout} />

      <div className="flex-1 py-8 sm:py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="mb-6 sm:mb-8">
            <h1 className="text-gray-900 mb-2">Confirm Payment</h1>
            <p className="text-gray-600">Please review order information and complete payment</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left Column - Order Summary */}
            <div className="lg:col-span-2 space-y-6">
              {/* Order Details */}
              <Card className="p-4 sm:p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Package className="size-5 text-blue-600" />
                  <h2 className="text-gray-900">Order Details</h2>
                </div>

                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-gray-500 mb-1">Product Link</p>
                    <p className="text-gray-900 break-all">{orderData.productLink}</p>
                  </div>

                  {orderData.size && (
                    <div>
                      <p className="text-gray-500 mb-1">Size</p>
                      <p className="text-gray-900">{orderData.size}</p>
                    </div>
                  )}

                  {orderData.color && (
                    <div>
                      <p className="text-gray-500 mb-1">Color</p>
                      <p className="text-gray-900">{orderData.color}</p>
                    </div>
                  )}

                  <div>
                    <p className="text-gray-500 mb-1">Quantity</p>
                    <p className="text-gray-900">{orderData.quantity}</p>
                  </div>

                  {orderData.notes && (
                    <div>
                      <p className="text-gray-500 mb-1">Notes</p>
                      <p className="text-gray-900">{orderData.notes}</p>
                    </div>
                  )}
                </div>
              </Card>

              {/* Shipping Address */}
              {orderData.shippingAddress && (
                <Card className="p-4 sm:p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <MapPin className="size-5 text-blue-600" />
                    <h2 className="text-gray-900">Shipping Address</h2>
                  </div>

                  <div className="space-y-1 text-sm text-gray-600">
                    <p><span className="text-gray-900">Recipient:</span>{orderData.shippingAddress.name}</p>
                    <p><span className="text-gray-900">Phone:</span>{orderData.shippingAddress.phone}</p>
                    <p><span className="text-gray-900">Address:</span>{orderData.shippingAddress.address}</p>
                  </div>
                </Card>
              )}

              {/* Payment Method */}
              <Card className="p-4 sm:p-6">
                <h2 className="text-gray-900 mb-4">Payment Method</h2>

                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                  <div className="space-y-3">
                    <Label
                      htmlFor="card"
                      className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer hover:border-blue-600 transition-colors"
                    >
                      <RadioGroupItem value="card" id="card" />
                      <CreditCard className="size-5 text-gray-600" />
                      <div className="flex-1">
                        <p className="text-gray-900">Credit/Debit Card</p>
                        <p className="text-xs text-gray-500">Supports Visa, Mastercard</p>
                      </div>
                    </Label>

                    <Label
                      htmlFor="paypal"
                      className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer hover:border-blue-600 transition-colors"
                    >
                      <RadioGroupItem value="paypal" id="paypal" />
                      <Wallet className="size-5 text-gray-600" />
                      <div className="flex-1">
                        <p className="text-gray-900">PayPal</p>
                        <p className="text-xs text-gray-500">Secure and fast online payment</p>
                      </div>
                    </Label>

                    <Label
                      htmlFor="bank"
                      className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer hover:border-blue-600 transition-colors"
                    >
                      <RadioGroupItem value="bank" id="bank" />
                      <Building2 className="size-5 text-gray-600" />
                      <div className="flex-1">
                        <p className="text-gray-900">Bank Transfer</p>
                        <p className="text-xs text-gray-500">Local bank transfer</p>
                      </div>
                    </Label>
                  </div>
                </RadioGroup>
              </Card>
            </div>

            {/* Right Column - Price Summary */}
            <div className="lg:col-span-1">
              <Card className="p-4 sm:p-6 sticky top-24">
                <h2 className="text-gray-900 mb-4">Cost Breakdown</h2>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-gray-600">
                    <span>Product Price</span>
                    <span>${productPrice.toFixed(2)}</span>
                  </div>

                  <div className="flex justify-between text-gray-600">
                    <span>Service Fee</span>
                    <span>${serviceFee.toFixed(2)}</span>
                  </div>

                  <div className="flex justify-between text-gray-600">
                    <span>Estimated Shipping</span>
                    <span>${shippingFee.toFixed(2)}</span>
                  </div>

                  <Separator />

                  <div className="flex justify-between text-gray-900">
                    <span>Total Amount</span>
                    <span className="text-blue-600">${totalAmount.toFixed(2)}</span>
                  </div>
                </div>

                <Button
                  onClick={handlePayment}
                  disabled={isProcessing}
                  className="w-full mt-6"
                  size="lg"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="size-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    'Pay Now'
                  )}
                </Button>

                <p className="text-xs text-gray-500 text-center mt-4">
                  By clicking pay, you agree to our Terms of Service
                </p>
              </Card>
            </div>
          </div>

          <div className="mt-6">
            <Button
              variant="outline"
              onClick={() => onNavigate('submission')}
              disabled={isProcessing}
            >
              Back to Edit
            </Button>
          </div>
        </div>
      </div>

      <PublicFooter />
    </div>
  );
}
