import { useState } from 'react';
import { OrderFormData } from '../App';
import { PublicHeader } from './PublicHeader';
import { PublicFooter } from './PublicFooter';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { Checkbox } from './ui/checkbox';
import { Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

type Frontend_AuthProps = {
  mode: 'login' | 'signup';
  onNavigate: (view: 'homepage' | 'help' | 'login' | 'signup' | 'submission') => void;
  onLogin: (email: string, name: string) => void;
  orderFormData: OrderFormData;
};

export function Frontend_Auth({ mode, onNavigate, onLogin, orderFormData }: Frontend_AuthProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (mode === 'signup') {
      if (!name.trim()) {
        toast.error('Please enter your name');
        return;
      }
      if (password !== confirmPassword) {
        toast.error('Passwords do not match');
        return;
      }
      if (password.length < 6) {
        toast.error('Password must be at least 6 characters');
        return;
      }
      if (!agreeToTerms) {
        toast.error('Please agree to the Terms of Service and Privacy Policy');
        return;
      }

      // Check if email already exists
      const existingUsers = JSON.parse(localStorage.getItem('buy4me_users') || '[]');
      const emailExists = existingUsers.some((u: any) => u.email === email);
      
      if (emailExists) {
        toast.error('This email is already registered');
        return;
      }

      // Save user to localStorage
      const newUser = {
        email,
        password,
        name,
        createdAt: new Date().toISOString()
      };
      existingUsers.push(newUser);
      localStorage.setItem('buy4me_users', JSON.stringify(existingUsers));

      toast.success('Registration successful!');
      onLogin(email, name);
      
      // If there's an order in progress, go to submission
      if (orderFormData.productLink) {
        onNavigate('submission');
      } else {
        onNavigate('homepage');
      }
    } else {
      // Login - verify email and password
      if (!email || !password) {
        toast.error('Please enter email and password');
        return;
      }

      // Check if user exists and password matches
      const existingUsers = JSON.parse(localStorage.getItem('buy4me_users') || '[]');
      const user = existingUsers.find((u: any) => u.email === email);
      
      if (!user) {
        toast.error('This email is not registered');
        return;
      }
      
      if (user.password !== password) {
        toast.error('Incorrect password');
        return;
      }

      toast.success('Login successful!');
      onLogin(email, user.name);
      
      // If there's an order in progress, go to submission
      if (orderFormData.productLink) {
        onNavigate('submission');
      } else {
        onNavigate('homepage');
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader user={null} onNavigate={onNavigate} onLogout={() => {}} />

      <div className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <Card className="w-full max-w-md p-6 sm:p-8">
          <div className="text-center mb-8">
            <h1 className="text-gray-900 mb-2">
              {mode === 'login' ? 'Login' : 'Create Account'}
            </h1>
            <p className="text-gray-600">
              {mode === 'login' ? 'Welcome back, continue your shopping journey' : 'Sign up to enjoy global shopping service'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <div className="space-y-2">
                <Label htmlFor="name">Name *</Label>
                <Input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  required
                />
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password *</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
              {mode === 'signup' && (
                <p className="text-xs text-gray-500">Password must be at least 6 characters</p>
              )}
            </div>

            {mode === 'signup' && (
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password *</Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showConfirmPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
              </div>
            )}

            {mode === 'login' && (
              <div className="flex items-center justify-between text-sm">
                <button
                  type="button"
                  className="text-blue-600 hover:text-blue-700"
                  onClick={() => toast.info('Please contact customer service to reset password')}
                >
                  Forgot password?
                </button>
              </div>
            )}

            {mode === 'signup' && (
              <div className="flex items-start gap-2">
                <Checkbox
                  id="terms"
                  checked={agreeToTerms}
                  onCheckedChange={(checked) => setAgreeToTerms(checked === true)}
                />
                <Label htmlFor="terms" className="text-sm cursor-pointer">
                  I have read and agree to{' '}
                  <button
                    type="button"
                    className="text-blue-600 hover:text-blue-700"
                    onClick={() => toast.info('Terms of Service')}
                  >
                    Terms of Service
                  </button>
                  {' '}and{' '}
                  <button
                    type="button"
                    className="text-blue-600 hover:text-blue-700"
                    onClick={() => toast.info('Privacy Policy')}
                  >
                    Privacy Policy
                  </button>
                </Label>
              </div>
            )}

            <Button type="submit" className="w-full">
              {mode === 'login' ? 'Login' : 'Sign Up'}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-600">
            {mode === 'login' ? (
              <p>
                Don't have an account?{' '}
                <button
                  onClick={() => onNavigate('signup')}
                  className="text-blue-600 hover:text-blue-700"
                >
                  Sign Up Now
                </button>
              </p>
            ) : (
              <p>
                Already have an account?{' '}
                <button
                  onClick={() => onNavigate('login')}
                  className="text-blue-600 hover:text-blue-700"
                >
                  Login Now
                </button>
              </p>
            )}
          </div>
        </Card>
      </div>

      <PublicFooter />
    </div>
  );
}