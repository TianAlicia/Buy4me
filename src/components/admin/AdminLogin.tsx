import { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { ArrowLeft, Eye, EyeOff, Shield } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import logoImage from 'figma:asset/a3c9a6e62f14080ce092f9b6fd7e59f84d7db42f.png';

type AdminLoginProps = {
  onLogin: (email: string, name: string, role: 'warehouse' | 'buy4me') => void;
  onBack: () => void;
};

// Admin account configuration
const ADMIN_ACCOUNTS = {
  admin: {
    password: 'admin123',
    role: 'buy4me' as const,
    name: 'Buy4Me Administrator'
  },
  recta: {
    password: 'recta123',
    role: 'warehouse' as const,
    name: 'Warehouse Administrator'
  }
};

export function AdminLogin({ onLogin, onBack }: AdminLoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!username || !password) {
      toast.error('Please enter username and password');
      return;
    }

    setIsSubmitting(true);

    // Verify account
    setTimeout(() => {
      const account = ADMIN_ACCOUNTS[username as keyof typeof ADMIN_ACCOUNTS];
      
      if (!account || account.password !== password) {
        toast.error('Incorrect username or password');
        setIsSubmitting(false);
        return;
      }

      // Login successful
      toast.success(`Welcome, ${account.name}!`);
      onLogin(
        `${username}@buy4me.az`,
        account.name,
        account.role
      );
      setIsSubmitting(false);
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-blue-800 p-4">
      <Card className="w-full max-w-md p-6 sm:p-8">
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-4 -ml-2"
        >
          <ArrowLeft className="size-4 mr-2" />
          Back to Homepage
        </Button>

        <div className="text-center mb-8">
          <div className="size-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="size-8 text-blue-600" />
          </div>
          <h1 className="text-gray-900 mb-2">Admin Login</h1>
          <p className="text-gray-600">Please login with administrator account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="username">Username</Label>
            <Input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              autoComplete="username"
              disabled={isSubmitting}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                autoComplete="current-password"
                disabled={isSubmitting}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                disabled={isSubmitting}
              >
                {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Logging in...' : 'Login'}
          </Button>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-sm text-gray-600 mb-3">Test Accounts:</p>
          <div className="space-y-2 text-sm">
            <div className="p-3 bg-blue-50 rounded-lg">
              <p className="text-gray-900 mb-1">Buy4Me Administrator</p>
              <p className="text-gray-600">Username: <code className="bg-white px-2 py-0.5 rounded">admin</code></p>
              <p className="text-gray-600">Password: <code className="bg-white px-2 py-0.5 rounded">admin123</code></p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <p className="text-gray-900 mb-1">Warehouse Administrator</p>
              <p className="text-gray-600">Username: <code className="bg-white px-2 py-0.5 rounded">recta</code></p>
              <p className="text-gray-600">Password: <code className="bg-white px-2 py-0.5 rounded">recta123</code></p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}