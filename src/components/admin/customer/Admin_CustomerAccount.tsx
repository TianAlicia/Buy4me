import { useState, useEffect } from 'react';
import { mockCustomers, Customer } from '../mockData';
import { Card } from '../../ui/card';
import { Button } from '../../ui/button';
import { Input } from '../../ui/input';
import { Label } from '../../ui/label';
import { Badge } from '../../ui/badge';
import { ArrowLeft, User, Mail, Phone, MapPin, Lock, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

type Admin_CustomerAccountProps = {
  customerId: string;
  onBack: () => void;
};

export function Admin_CustomerAccount({ customerId, onBack }: Admin_CustomerAccountProps) {
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => {
    const foundCustomer = mockCustomers.find(c => c.id === customerId);
    if (foundCustomer) {
      setCustomer(foundCustomer);
      setName(foundCustomer.name);
      setEmail(foundCustomer.email);
      setPhone(foundCustomer.phone);
    }
  }, [customerId]);

  const handleSaveChanges = () => {
    toast.success('Customer information updated');
    if (customer) {
      setCustomer({
        ...customer,
        name,
        email,
        phone
      });
    }
  };

  const handleResetPassword = () => {
    toast.success('Password reset email sent to customer');
  };

  const handleToggleStatus = () => {
    if (!customer) return;
    
    const newStatus = customer.status === 'active' ? 'frozen' : 'active';
    setCustomer({
      ...customer,
      status: newStatus
    });
    toast.success(`Account ${newStatus === 'frozen' ? 'frozen' : 'unfrozen'}`);
  };

  if (!customer) {
    return (
      <div className="p-8">
        <p className="text-gray-500">Customer not found</p>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <Button onClick={onBack} variant="ghost" className="mb-4 sm:mb-6 -ml-2">
        <ArrowLeft className="size-4 mr-2" />
        Back to Customer List
      </Button>

      <div className="mb-4 sm:mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-2">
          <h1 className="text-gray-900">{customer.name}</h1>
          <Badge className={
            customer.status === 'active'
              ? 'bg-green-100 text-green-800 border-green-200'
              : 'bg-red-100 text-red-800 border-red-200'
          }>
            {customer.status === 'active' ? 'Active Account' : 'Frozen'}
          </Badge>
        </div>
        <p className="text-gray-600 text-sm sm:text-base">Customer ID: {customer.id}</p>
      </div>

      <div className="grid gap-4 sm:gap-6">
        {/* Account Statistics */}
        <div className="grid sm:grid-cols-3 gap-4">
          <Card className="p-4 sm:p-6">
            <p className="text-gray-600 text-sm mb-1">Registration Date</p>
            <p className="text-gray-900">{customer.registeredDate}</p>
          </Card>
          <Card className="p-4 sm:p-6">
            <p className="text-gray-600 text-sm mb-1">Total Orders</p>
            <p className="text-gray-900">{customer.totalOrders}</p>
          </Card>
          <Card className="p-4 sm:p-6">
            <p className="text-gray-600 text-sm mb-1">Total Spent</p>
            <p className="text-gray-900">${customer.totalSpent.toFixed(2)}</p>
          </Card>
        </div>

        {/* Basic Information */}
        <Card className="p-4 sm:p-6">
          <div className="flex items-center gap-2 mb-4">
            <User className="size-5 text-blue-600" />
            <h2 className="text-gray-900">Basic Information</h2>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="flex items-center gap-2">
                <Mail className="size-4 text-gray-400" />
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <div className="flex items-center gap-2">
                <Phone className="size-4 text-gray-400" />
                <Input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="flex-1"
                />
              </div>
            </div>

            <Button onClick={handleSaveChanges} className="w-full sm:w-auto">
              <CheckCircle2 className="size-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </Card>

        {/* Addresses */}
        <Card className="p-4 sm:p-6">
          <div className="flex items-center gap-2 mb-4">
            <MapPin className="size-5 text-blue-600" />
            <h2 className="text-gray-900">Shipping Addresses</h2>
          </div>

          <div className="space-y-3">
            {customer.addresses.map((address) => (
              <div key={address.id} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <p className="text-gray-900">{address.name}</p>
                  {address.isDefault && (
                    <Badge className="bg-blue-100 text-blue-800 border-blue-200 text-xs">
                      Default
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-gray-600 mb-1">{address.phone}</p>
                <p className="text-sm text-gray-600">{address.address}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Security Actions */}
        <Card className="p-4 sm:p-6">
          <div className="flex items-center gap-2 mb-4">
            <Lock className="size-5 text-blue-600" />
            <h2 className="text-gray-900">Security Actions</h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 border border-gray-200 rounded-lg">
            <div className="flex-1">
              <p className="text-gray-900 mb-1">Reset Password</p>
              <p className="text-sm text-gray-600">Send password reset link to customer email</p>
            </div>
            <Button
              onClick={handleResetPassword}
              variant="outline"
              className="w-full sm:w-auto"
            >
              Send Reset Email
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}