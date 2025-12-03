import { useState } from 'react';
import { Address } from '../App';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { AddressCard } from './AddressCard';
import { AddressDialog } from './AddressDialog';
import { Lock, MapPin, Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

// Mock data
const mockAddresses: Address[] = [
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

export function CustomerCenter_Settings() {
  const [addresses, setAddresses] = useState<Address[]>(mockAddresses);
  const [isAddressDialogOpen, setIsAddressDialogOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);
  
  // Password change states
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState<'weak' | 'medium' | 'strong' | null>(null);

  const handlePasswordChange = (password: string) => {
    setNewPassword(password);
    
    if (password.length === 0) {
      setPasswordStrength(null);
    } else if (password.length < 6) {
      setPasswordStrength('weak');
    } else if (password.length < 10 || !/[0-9]/.test(password) || !/[a-zA-Z]/.test(password)) {
      setPasswordStrength('medium');
    } else {
      setPasswordStrength('strong');
    }
  };

  const handleSubmitPasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!oldPassword || !newPassword || !confirmPassword) {
      toast.error('Please fill in all password fields');
      return;
    }
    
    if (newPassword !== confirmPassword) {
      toast.error('New password and confirm password do not match');
      return;
    }
    
    if (newPassword.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    
    // Mock password change
    toast.success('Password changed successfully');
    setOldPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setPasswordStrength(null);
  };

  const handleAddAddress = () => {
    setEditingAddress(null);
    setIsAddressDialogOpen(true);
  };

  const handleEditAddress = (address: Address) => {
    setEditingAddress(address);
    setIsAddressDialogOpen(true);
  };

  const handleDeleteAddress = (id: string) => {
    setAddresses(addresses.filter(addr => addr.id !== id));
    toast.success('Address deleted');
  };

  const handleSetDefaultAddress = (id: string) => {
    setAddresses(addresses.map(addr => ({
      ...addr,
      isDefault: addr.id === id
    })));
    toast.success('Default address updated');
  };

  const handleSaveAddress = (address: Omit<Address, 'id'>) => {
    if (editingAddress) {
      // Edit existing
      setAddresses(addresses.map(addr => 
        addr.id === editingAddress.id ? { ...address, id: addr.id } : addr
      ));
      toast.success('Address updated');
    } else {
      // Add new
      const newAddress: Address = {
        ...address,
        id: Date.now().toString()
      };
      setAddresses([...addresses, newAddress]);
      toast.success('Address added');
    }
    setIsAddressDialogOpen(false);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mb-6 sm:mb-8">
        <h1 className="text-gray-900 mb-2">Settings</h1>
        <p className="text-gray-600 text-sm sm:text-base">Manage your account security and shipping addresses</p>
      </div>

      <div className="grid gap-4 sm:gap-6 max-w-4xl">
        {/* Change Password */}
        <Card className="p-4 sm:p-6">
          <div className="flex items-center gap-2 mb-4 sm:mb-6">
            <Lock className="size-5 text-blue-600" />
            <h2 className="text-gray-900">Change Password</h2>
          </div>

          <form onSubmit={handleSubmitPasswordChange} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="old-password">Current Password</Label>
              <div className="relative">
                <Input
                  id="old-password"
                  type={showOldPassword ? 'text' : 'password'}
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  placeholder="Enter current password"
                />
                <button
                  type="button"
                  onClick={() => setShowOldPassword(!showOldPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showOldPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="new-password">New Password</Label>
              <div className="relative">
                <Input
                  id="new-password"
                  type={showNewPassword ? 'text' : 'password'}
                  value={newPassword}
                  onChange={(e) => handlePasswordChange(e.target.value)}
                  placeholder="Enter new password"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showNewPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
              {passwordStrength && (
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all ${
                        passwordStrength === 'weak'
                          ? 'w-1/3 bg-red-500'
                          : passwordStrength === 'medium'
                          ? 'w-2/3 bg-yellow-500'
                          : 'w-full bg-green-500'
                      }`}
                    />
                  </div>
                  <span className="text-xs text-gray-600">
                    {passwordStrength === 'weak' && 'Weak'}
                    {passwordStrength === 'medium' && 'Medium'}
                    {passwordStrength === 'strong' && 'Strong'}
                  </span>
                </div>
              )}
              <p className="text-xs text-gray-500">Password must be at least 6 characters, recommended to include letters and numbers</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirm-password">Confirm New Password</Label>
              <div className="relative">
                <Input
                  id="confirm-password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter new password"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showConfirmPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
              {confirmPassword && newPassword === confirmPassword && (
                <div className="flex items-center gap-1 text-green-600 text-sm">
                  <CheckCircle2 className="size-4" />
                  <span>Passwords match</span>
                </div>
              )}
            </div>

            <Button type="submit" className="w-full">
              Confirm Password Change
            </Button>
          </form>
        </Card>

        {/* Address Management */}
        <Card className="p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0 mb-4 sm:mb-6">
            <div className="flex items-center gap-2">
              <MapPin className="size-5 text-blue-600" />
              <h2 className="text-gray-900">Shipping Address Management</h2>
            </div>
            <Button onClick={handleAddAddress} className="w-full sm:w-auto">
              Add Address
            </Button>
          </div>

          <div className="space-y-3 sm:space-y-4">
            {addresses.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <MapPin className="size-12 mx-auto mb-3 text-gray-300" />
                <p>No shipping addresses</p>
                <Button onClick={handleAddAddress} variant="outline" className="mt-4">
                  Add First Address
                </Button>
              </div>
            ) : (
              addresses.map(address => (
                <AddressCard
                  key={address.id}
                  address={address}
                  onEdit={() => handleEditAddress(address)}
                  onDelete={() => handleDeleteAddress(address.id)}
                  onSetDefault={() => handleSetDefaultAddress(address.id)}
                />
              ))
            )}
          </div>
        </Card>
      </div>

      <AddressDialog
        open={isAddressDialogOpen}
        onOpenChange={setIsAddressDialogOpen}
        address={editingAddress}
        onSave={handleSaveAddress}
      />
    </div>
  );
}