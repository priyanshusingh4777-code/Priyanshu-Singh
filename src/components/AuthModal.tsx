import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Phone, Lock, Eye, EyeOff, ShieldCheck } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (name: string, email: string) => void;
}

export default function AuthModal({ isOpen, onClose, onLoginSuccess }: AuthModalProps) {
  const [activeTab, setActiveTab] = useState<'email' | 'otp' | 'google'>('email');
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }
    setError('');
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess(email.split('@')[0], email);
      onClose();
    }, 1200);
  };

  const handleOtpRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) {
      setError('Please enter your phone number');
      return;
    }
    setError('');
    setOtpSent(true);
  };

  const handleOtpVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp) {
      setError('Please enter the OTP');
      return;
    }
    setError('');
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess('Rider_Phone', `${phone}@bikemod.ai`);
      onClose();
    }, 1200);
  };

  const handleGoogleLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess('Priyanshu Singh', 'priyanshusingh4777@gmail.com');
      onClose();
    }, 1000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div id="auth-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-[#0c0d12]/95 p-8 shadow-2xl backdrop-blur-xl"
        >
          {/* Orange/Blue glow accents */}
          <div className="absolute -top-12 -left-12 h-32 w-32 rounded-full bg-orange-600/10 blur-2xl" />
          <div className="absolute -bottom-12 -right-12 h-32 w-32 rounded-full bg-cyan-500/10 blur-2xl" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 rounded-full p-1 text-gray-400 hover:bg-white/5 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Header */}
          <div className="mb-6 text-center">
            <h3 className="text-2xl font-bold tracking-tight text-white">
              Access <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">BikeMod AI</span>
            </h3>
            <p className="mt-1 text-sm text-gray-400">Unlock high-fidelity custom design configurations</p>
          </div>

          {/* Tabs */}
          <div className="mb-6 flex rounded-lg bg-white/5 p-1">
            <button
              onClick={() => { setActiveTab('email'); setError(''); }}
              className={`flex-1 rounded-md py-2 text-xs font-medium transition ${
                activeTab === 'email' ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/20' : 'text-gray-400 hover:text-white'
              }`}
            >
              Email Login
            </button>
            <button
              onClick={() => { setActiveTab('otp'); setError(''); }}
              className={`flex-1 rounded-md py-2 text-xs font-medium transition ${
                activeTab === 'otp' ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/20' : 'text-gray-400 hover:text-white'
              }`}
            >
              Phone OTP
            </button>
            <button
              onClick={() => { setActiveTab('google'); setError(''); }}
              className={`flex-1 rounded-md py-2 text-xs font-medium transition ${
                activeTab === 'google' ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/20' : 'text-gray-400 hover:text-white'
              }`}
            >
              Social Login
            </button>
          </div>

          {error && (
            <div className="mb-4 rounded-lg bg-red-500/10 border border-red-500/20 p-3 text-xs text-red-400">
              {error}
            </div>
          )}

          {/* Content tabs */}
          {activeTab === 'email' && (
            <form onSubmit={handleEmailSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Email Address</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
                    <Mail className="h-4 w-4" />
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full rounded-lg border border-white/10 bg-black/40 py-2.5 pl-10 pr-4 text-sm text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Password</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
                    <Lock className="h-4 w-4" />
                  </span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full rounded-lg border border-white/10 bg-black/40 py-2.5 pl-10 pr-10 text-sm text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-white"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-gray-400">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input type="checkbox" className="rounded border-white/10 bg-black/40 text-orange-500 focus:ring-0 focus:ring-offset-0" />
                  <span>Remember me</span>
                </label>
                <button type="button" onClick={() => setError('Password reset instructions sent to your email')} className="hover:text-orange-400 transition">
                  Forgot Password?
                </button>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full rounded-lg bg-gradient-to-r from-orange-600 to-amber-500 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-600/30 hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-50"
              >
                {isLoading ? 'Authenticating...' : 'Sign In / Sign Up'}
              </button>
            </form>
          )}

          {activeTab === 'otp' && (
            <div className="space-y-4">
              {!otpSent ? (
                <form onSubmit={handleOtpRequest} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Phone Number</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
                        <Phone className="h-4 w-4" />
                      </span>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full rounded-lg border border-white/10 bg-black/40 py-2.5 pl-10 pr-4 text-sm text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                        required
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-lg bg-gradient-to-r from-orange-600 to-amber-500 py-3 text-sm font-semibold text-white hover:opacity-90 transition active:scale-[0.98]"
                  >
                    Send One-Time Password (OTP)
                  </button>
                </form>
              ) : (
                <form onSubmit={handleOtpVerify} className="space-y-4">
                  <div className="rounded-lg bg-orange-500/10 border border-orange-500/20 p-3 text-xs text-orange-400">
                    OTP sent to {phone}. Enter code below.
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">6-Digit OTP</label>
                    <input
                      type="text"
                      maxLength={6}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      placeholder="123456"
                      className="w-full tracking-[1em] text-center rounded-lg border border-white/10 bg-black/40 py-2.5 text-lg font-bold text-white focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                      required
                    />
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <button type="button" onClick={() => setOtpSent(false)} className="text-gray-400 hover:text-white transition">
                      Change phone number
                    </button>
                    <button type="button" onClick={() => setError('A new OTP has been sent')} className="text-orange-400 hover:text-orange-300 transition">
                      Resend Code
                    </button>
                  </div>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full rounded-lg bg-gradient-to-r from-orange-600 to-amber-500 py-3 text-sm font-semibold text-white hover:opacity-90 transition active:scale-[0.98] disabled:opacity-50"
                  >
                    {isLoading ? 'Verifying OTP...' : 'Verify & Continue'}
                  </button>
                </form>
              )}
            </div>
          )}

          {activeTab === 'google' && (
            <div className="space-y-4 text-center">
              <p className="text-sm text-gray-400">Log in immediately using secure oauth partners</p>
              <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={isLoading}
                className="w-full flex items-center justify-center space-x-3 rounded-lg border border-white/10 bg-white/5 py-3 hover:bg-white/10 transition active:scale-[0.98] text-sm text-white font-medium"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24">
                  <path fill="#EA4335" d="M12 5.04c1.78 0 3.37.61 4.62 1.8l3.46-3.46C17.99 1.19 15.15.28 12 .28 7.23.28 3.19 3 1.25 6.96l4.08 3.16C6.29 7.15 8.91 5.04 12 5.04z" />
                  <path fill="#4285F4" d="M23.49 12.27c0-.81-.07-1.59-.2-2.36H12v4.47h6.44c-.28 1.47-1.11 2.71-2.36 3.56l3.65 2.83c2.13-1.97 3.36-4.87 3.36-8.5z" />
                  <path fill="#FBBC05" d="M5.33 14.88c-.24-.71-.38-1.47-.38-2.26s.14-1.55.38-2.26L1.25 7.2c-.8 1.6-1.25 3.4-1.25 5.3s.45 3.7 1.25 5.3l4.08-3.16z" />
                  <path fill="#34A853" d="M12 23.28c3.24 0 5.95-1.08 7.93-2.91l-3.65-2.83c-1.01.68-2.31 1.08-3.78 1.08-3.09 0-5.71-2.11-6.67-5.08L1.25 16.7c1.94 3.96 5.98 6.58 10.75 6.58z" />
                </svg>
                <span>Continue with Google</span>
              </button>
              
              <div className="pt-4 border-t border-white/5 flex items-center justify-center space-x-2 text-xs text-gray-500">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                <span>Authorized via OAuth, safe and encrypted.</span>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
