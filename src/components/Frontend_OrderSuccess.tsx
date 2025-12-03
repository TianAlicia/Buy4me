import { User, OrderFormData } from '../App';
import { PublicHeader } from './PublicHeader';
import { PublicFooter } from './PublicFooter';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { CheckCircle2, Clock, Home, Package } from 'lucide-react';

type Frontend_OrderSuccessProps = {
  user: User;
  orderId: string | null;
  orderData: OrderFormData;
  onNavigate: (view: 'homepage' | 'customer-portal') => void;
  onLogout: () => void;
};

export function Frontend_OrderSuccess({
  user,
  orderId,
  orderData,
  onNavigate,
  onLogout
}: Frontend_OrderSuccessProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader user={user} onNavigate={onNavigate} onLogout={onLogout} />

      <div className="flex-1 py-12 sm:py-20 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          {/* Success Icon */}
          <div className="text-center mb-8">
            <div className="size-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="size-12 text-green-600" />
            </div>
            <h1 className="text-gray-900 mb-2">Order Submitted Successfully!</h1>
            <p className="text-gray-600 text-lg">
              Your order has been submitted and is awaiting administrator review
            </p>
          </div>

          {/* Order Info Card */}
          <Card className="p-6 sm:p-8 mb-6">
            <div className="text-center mb-6">
              <p className="text-gray-600 mb-2">Order Number</p>
              <p className="text-gray-900">{orderId}</p>
            </div>

            {/* Status Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <div className="flex items-start gap-3">
                <Clock className="size-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-blue-900 mb-1">Current Status: Pending Review</h3>
                  <p className="text-blue-800 text-sm">
                    Our team is reviewing your order, including product links, prices, inventory, and other information. After review is completed, the system will generate an official invoice and payment link.
                  </p>
                </div>
              </div>
            </div>

            {/* Process Timeline */}
            <div className="space-y-4">
              <h3 className="text-gray-900 mb-3">Next Steps</h3>
              
              <div className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="size-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="size-5 text-green-600" />
                  </div>
                  <div className="w-0.5 h-full bg-gray-200 my-1"></div>
                </div>
                <div className="pb-4">
                  <p className="text-gray-900 mb-1">1. Order Submitted</p>
                  <p className="text-sm text-gray-600">Your order has been successfully submitted to the system</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="size-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="size-5 text-blue-600" />
                  </div>
                  <div className="w-0.5 h-full bg-gray-200 my-1"></div>
                </div>
                <div className="pb-4">
                  <p className="text-gray-900 mb-1">2. Administrator Review</p>
                  <p className="text-sm text-gray-600">We will check product information, prices, and inventory (estimated 1-2 hours)</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="size-8 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-gray-500 text-sm">3</span>
                  </div>
                  <div className="w-0.5 h-full bg-gray-200 my-1"></div>
                </div>
                <div className="pb-4">
                  <p className="text-gray-900 mb-1">3. Invoice Generated</p>
                  <p className="text-sm text-gray-600">After review approval, the system will generate an official invoice and payment link</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="size-8 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-gray-500 text-sm">4</span>
                  </div>
                  <div className="w-0.5 h-full bg-gray-200 my-1"></div>
                </div>
                <div className="pb-4">
                  <p className="text-gray-900 mb-1">4. You Receive Payment Link</p>
                  <p className="text-sm text-gray-600">Receive invoice and payment link through your account or WhatsApp</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="size-8 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-gray-500 text-sm">5</span>
                  </div>
                  <div className="w-0.5 h-full bg-gray-200 my-1"></div>
                </div>
                <div className="pb-4">
                  <p className="text-gray-900 mb-1">5. Complete Payment</p>
                  <p className="text-sm text-gray-600">After paying the full invoice amount, we will start procurement immediately</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="size-8 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                    <Package className="size-5 text-gray-500" />
                  </div>
                </div>
                <div>
                  <p className="text-gray-900 mb-1">6. Procurement and Shipping</p>
                  <p className="text-sm text-gray-600">We purchase products from Spanish stores and arrange international shipping</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              onClick={() => onNavigate('customer-portal')}
              className="flex-1"
            >
              <Package className="size-5 mr-2" />
              View My Orders
            </Button>
            <Button
              onClick={() => onNavigate('homepage')}
              variant="outline"
              className="flex-1"
            >
              <Home className="size-5 mr-2" />
              Back to Homepage
            </Button>
          </div>

          {/* Info Box */}
          <Card className="p-4 mt-6 bg-gray-50">
            <p className="text-sm text-gray-600 text-center">
              💡 <span className="text-gray-900">Tip:</span> You can view order status, invoices, and payment links anytime in "Customer Center"
            </p>
          </Card>
        </div>
      </div>

      <PublicFooter />
    </div>
  );
}
