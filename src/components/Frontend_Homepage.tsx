import { useState } from 'react';
import { User } from '../App';
import { PublicHeader } from './PublicHeader';
import { PublicFooter } from './PublicFooter';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { ShoppingCart, Package, Truck, CheckCircle2, Link2, Shield, Clock, DollarSign } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

type Frontend_HomepageProps = {
  user: User;
  onNavigate: (view: 'homepage' | 'help' | 'login' | 'signup' | 'customer-portal') => void;
  onStartOrder: (productLink: string) => void;
  onLogout: () => void;
};

export function Frontend_Homepage({ user, onNavigate, onStartOrder, onLogout }: Frontend_HomepageProps) {
  const [productLink, setProductLink] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (productLink.trim()) {
      onStartOrder(productLink.trim());
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader user={user} onNavigate={onNavigate} onLogout={onLogout} />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-cyan-500 to-cyan-700 text-white py-12 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <h1 className="text-white mb-4 sm:mb-6">
                Shop Globally, Delivered to Your Door
              </h1>
              <p className="text-lg sm:text-xl text-cyan-50 mb-6 sm:mb-8">
                Professional shopping service, helping you buy products from any global website, shipped directly to Azerbaijan
              </p>

              {/* Order Form */}
              <form onSubmit={handleSubmit} className="bg-white rounded-lg p-4 sm:p-6 shadow-xl">
                <label className="block text-gray-900 mb-3">
                  Paste product link to start shopping
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <Link2 className="absolute left-3 top-1/2 transform -translate-y-1/2 size-5 text-gray-400" />
                    <Input
                      type="url"
                      placeholder="https://www.zara.com/product/..."
                      value={productLink}
                      onChange={(e) => setProductLink(e.target.value)}
                      className="pl-10 h-12"
                      required
                    />
                  </div>
                  <Button type="submit" size="lg" className="h-12 whitespace-nowrap">
                    Start Shopping
                  </Button>
                </div>
                <p className="text-sm text-gray-500 mt-3">
                  Supports major global shopping sites like Zara, H&M, Amazon, etc.
                </p>
              </form>
            </div>

            <div className="hidden lg:block">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1557821552-17105176677c?w=800"
                alt="Online Shopping"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-12 sm:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-gray-900 mb-4">How It Works</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Four simple steps to complete your global shopping
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8 lg:gap-6">
            {/* Step 1 */}
            <div className="flex-1 flex flex-col items-center text-center">
              <div className="mb-4">
                <ShoppingCart className="size-12 text-cyan-600" />
              </div>
              <h3 className="text-gray-900 mb-2 text-lg font-semibold">Submit Order</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Paste product link, fill in purchase details and shipping address
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex-1 flex flex-col items-center text-center">
              <div className="mb-4">
                <Package className="size-12 text-cyan-600" />
              </div>
              <h3 className="text-gray-900 mb-2 text-lg font-semibold">We Shop</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Professional team purchases for you and conducts strict quality inspection
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex-1 flex flex-col items-center text-center">
              <div className="mb-4">
                <Truck className="size-12 text-cyan-600" />
              </div>
              <h3 className="text-gray-900 mb-2 text-lg font-semibold">International Shipping</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Safe packaging, customs declaration, fast logistics shipping
              </p>
            </div>

            {/* Step 4 */}
            <div className="flex-1 flex flex-col items-center text-center">
              <div className="mb-4">
                <CheckCircle2 className="size-12 text-cyan-600" />
              </div>
              <h3 className="text-gray-900 mb-2 text-lg font-semibold">Home Delivery</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Delivered to your specified address, order completed
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 sm:py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-gray-900 mb-4">Why Choose Us</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              One-stop global shopping solution
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {/* Secure & Reliable */}
            <div className="text-left">
              <div className="flex items-start mb-4">
                <div className="mr-4 mt-1">
                  <Shield className="size-6 text-cyan-600" />
                </div>
                <h3 className="text-gray-900 text-lg font-semibold">Secure & Reliable</h3>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed pl-10">
                Authentic guarantee, professional packaging, ensuring safe and complete delivery. All products undergo strict quality inspection with guaranteed quality.
              </p>
            </div>

            {/* Fast & Efficient */}
            <div className="text-left">
              <div className="flex items-start mb-4">
                <div className="mr-4 mt-1">
                  <Clock className="size-6 text-cyan-600" />
                </div>
                <h3 className="text-gray-900 text-lg font-semibold">Fast & Efficient</h3>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed pl-10">
                7-14 days fast delivery, real-time tracking of logistics status. Professional logistics team ensures your orders are processed quickly.
              </p>
            </div>

            {/* Transparent Pricing */}
            <div className="text-left">
              <div className="flex items-start mb-4">
                <div className="mr-4 mt-1">
                  <DollarSign className="size-6 text-cyan-600" />
                </div>
                <h3 className="text-gray-900 text-lg font-semibold">Transparent Pricing</h3>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed pl-10">
                No hidden fees, clear pricing, worry-free shopping. All fees are transparently displayed before order confirmation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-20 bg-gradient-to-br from-cyan-500 to-cyan-500 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-white mb-4">Ready to Start Global Shopping?</h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Sign up now and enjoy professional international shopping service
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              variant="secondary"
              onClick={() => onNavigate('signup')}
              className="bg-white text-cyan-600 hover:bg-gray-100"
            >
              Sign Up Free
            </Button>
            <Button
              size="lg"
              variant="secondary"
              onClick={() => onNavigate('signup')}
              className="bg-white text-cyan-600 hover:bg-gray-100"
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}