import { User } from '../App';
import { PublicHeader } from './PublicHeader';
import { PublicFooter } from './PublicFooter';
import { Card } from './ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { Mail, Phone, MessageCircle, ShoppingCart, Package, Truck, CheckCircle2, MapPin } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

type Frontend_HelpProps = {
  user: User;
  onNavigate: (view: 'homepage') => void;
  onLogout: () => void;
};

export function Frontend_Help({ user, onNavigate, onLogout }: Frontend_HelpProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader user={user} onNavigate={onNavigate} onLogout={onLogout} />

      <div className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-12 sm:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-white mb-4">Help Center</h1>
              <p className="text-blue-100 text-lg">
                Learn about Buy4Me's service process and frequently asked questions
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-gray-900 text-center mb-8">Contact Us</h2>
              
              <div className="grid sm:grid-cols-3 gap-6">
                <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                  <div className="size-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Phone className="size-6 text-blue-600" />
                  </div>
                  <h3 className="text-gray-900 text-sm mb-2">Customer Service Phone</h3>
                  <p className="text-gray-600 text-sm">+994 12 345 6789</p>
                  <p className="text-xs text-gray-500 mt-1">Monday to Saturday 9:00-18:00</p>
                </Card>

                <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                  <div className="size-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Mail className="size-6 text-green-600" />
                  </div>
                  <h3 className="text-gray-900 text-sm mb-2">Email</h3>
                  <p className="text-gray-600 text-sm break-all">support@buy4me.az</p>
                  <p className="text-xs text-gray-500 mt-1">Response within 24 hours</p>
                </Card>

                <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                  <div className="size-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MessageCircle className="size-6 text-purple-600" />
                  </div>
                  <h3 className="text-gray-900 text-sm mb-2">Online Support</h3>
                  <p className="text-gray-600 text-sm">WhatsApp / Telegram</p>
                  <p className="text-xs text-gray-500 mt-1">Real-time online consultation</p>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-gray-900 text-center mb-4">Buy4Me Workflow</h2>
              <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
                From order to delivery, we provide you with transparent, secure and reliable shopping service
              </p>

              <div className="grid gap-8">
                {/* Step 1 */}
                <Card className="p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row gap-6">
                    <div className="flex-shrink-0">
                      <div className="size-16 bg-blue-100 rounded-full flex items-center justify-center">
                        <ShoppingCart className="size-8 text-blue-600" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="bg-blue-600 text-white text-sm px-3 py-1 rounded-full">Step 1</span>
                        <h3 className="text-gray-900">Customer Submits Shopping Request</h3>
                      </div>
                      <p className="text-gray-600 mb-4">
                        You paste the product link you want to buy on the homepage (such as Zara, H&M, Amazon, etc.), fill in product details (size, color, quantity), shipping address and complete payment.
                      </p>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li className="flex items-start gap-2">
                          <span className="text-blue-600 mt-0.5">•</span>
                          <span>Supports major global shopping websites</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-blue-600 mt-0.5">•</span>
                          <span>Can upload product screenshots to ensure accuracy</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-blue-600 mt-0.5">•</span>
                          <span>Transparent fees, including service fee and shipping</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </Card>

                {/* Step 2 */}
                <Card className="p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row gap-6">
                    <div className="flex-shrink-0">
                      <div className="size-16 bg-green-100 rounded-full flex items-center justify-center">
                        <Package className="size-8 text-green-600" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="bg-green-600 text-white text-sm px-3 py-1 rounded-full">Step 2</span>
                        <h3 className="text-gray-900">Buy4Me Procurement and Inspection</h3>
                      </div>
                      <p className="text-gray-600 mb-4">
                        Our professional procurement team starts purchasing immediately after receiving the order, buying products from official channels to ensure 100% authenticity. After the products arrive, we conduct careful inspection and enter the shipping process after confirmation.
                      </p>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li className="flex items-start gap-2">
                          <span className="text-green-600 mt-0.5">•</span>
                          <span>Professional team with rich experience</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-green-600 mt-0.5">•</span>
                          <span>Authentic guarantee, supports inspection</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-green-600 mt-0.5">•</span>
                          <span>Real-time order status updates</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </Card>

                {/* Step 3 */}
                <Card className="p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row gap-6">
                    <div className="flex-shrink-0">
                      <div className="size-16 bg-purple-100 rounded-full flex items-center justify-center">
                        <Truck className="size-8 text-purple-600" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="bg-purple-600 text-white text-sm px-3 py-1 rounded-full">Step 3</span>
                        <h3 className="text-gray-900">International Shipping to Azerbaijan</h3>
                      </div>
                      <p className="text-gray-600 mb-4">
                        Products are packaged and sent to our warehouse. After the warehouse receives the goods, they will take photos of the package and upload them to your customer center. You can view detailed information such as product weight and dimensions.
                      </p>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li className="flex items-start gap-2">
                          <span className="text-purple-600 mt-0.5">•</span>
                          <span>Professional packaging to ensure shipping safety</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-purple-600 mt-0.5">•</span>
                          <span>Provides package photos and detailed information</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-purple-600 mt-0.5">•</span>
                          <span>Trackable logistics status</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </Card>

                {/* Step 4 */}
                <Card className="p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row gap-6">
                    <div className="flex-shrink-0">
                      <div className="size-16 bg-orange-100 rounded-full flex items-center justify-center">
                        <CheckCircle2 className="size-8 text-orange-600" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="bg-orange-600 text-white text-sm px-3 py-1 rounded-full">Step 4</span>
                        <h3 className="text-gray-900">Local Delivery in Azerbaijan</h3>
                      </div>
                      <p className="text-gray-600 mb-4">
                        After the package arrives in Azerbaijan, local logistics will deliver it to your specified shipping address. You can view the delivery status in real-time in your customer center to ensure smooth receipt.
                      </p>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li className="flex items-start gap-2">
                          <span className="text-orange-600 mt-0.5">•</span>
                          <span>Door-to-door delivery, no need to pick up</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-orange-600 mt-0.5">•</span>
                          <span>Estimated 7-14 business days delivery</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-orange-600 mt-0.5">•</span>
                          <span>Order completed after signing</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Visual Diagram */}
              <div className="mt-12">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200"
                  alt="Shipping Process"
                  className="w-full rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-gray-900 text-center mb-8">Frequently Asked Questions</h2>

              <Accordion type="single" collapsible className="space-y-4">
                <AccordionItem value="item-1" className="bg-gray-50 rounded-lg px-6">
                  <AccordionTrigger>How is shipping calculated?</AccordionTrigger>
                  <AccordionContent>
                    Shipping is calculated based on the actual weight and volume of the product. We will provide an estimated shipping cost when you place your order. The actual shipping cost may vary slightly due to packaging weight, but the difference will not exceed 10%.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-2" className="bg-gray-50 rounded-lg px-6">
                  <AccordionTrigger>How long does it take to receive the product?</AccordionTrigger>
                  <AccordionContent>
                    From order to delivery, the entire process usually takes 7-14 business days. The specific time depends on product procurement speed and international logistics conditions. You can check the order status anytime in your customer center.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-3" className="bg-gray-50 rounded-lg px-6">
                  <AccordionTrigger>Can I return or exchange products?</AccordionTrigger>
                  <AccordionContent>
                    If the product has quality issues or does not match the description, we support returns and exchanges within 7 days. However, since this is international shopping, the return/exchange process is longer. We recommend carefully confirming product information before placing an order. Returns/exchanges for non-quality issues may require bearing round-trip shipping costs.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-4" className="bg-gray-50 rounded-lg px-6">
                  <AccordionTrigger>Which websites do you support for shopping?</AccordionTrigger>
                  <AccordionContent>
                    We support shopping services from major global shopping websites, including but not limited to: Zara, H&M, Mango, Amazon, ASOS, Nike, Adidas, etc. If the website you need is not on the list, please contact customer service for consultation.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-5" className="bg-gray-50 rounded-lg px-6">
                  <AccordionTrigger>What is the shopping service fee?</AccordionTrigger>
                  <AccordionContent>
                    The shopping service fee is 10-15% of the product price, with a minimum of $10. The specific fee will be clearly displayed when you place your order, with no hidden fees.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-6" className="bg-gray-50 rounded-lg px-6">
                  <AccordionTrigger>How to ensure the products are authentic?</AccordionTrigger>
                  <AccordionContent>
                    We only purchase products from official websites and authorized dealers to ensure 100% authenticity. After products arrive, our team conducts careful inspection and takes photos for your review. If there are any quality issues, we promise a full refund.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </section>

        {/* Location Info */}
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <Card className="p-6 sm:p-8">
                <div className="flex items-start gap-4">
                  <MapPin className="size-8 text-blue-600 flex-shrink-0" />
                  <div>
                    <h3 className="text-gray-900 mb-2">Our Office Address</h3>
                    <p className="text-gray-600 mb-4">
                      Baku Business Center, Azerbaijan
                    </p>
                    <p className="text-sm text-gray-500">
                      Welcome to visit and consult, our team is always ready to serve you
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>
      </div>

      <PublicFooter />
    </div>
  );
}
