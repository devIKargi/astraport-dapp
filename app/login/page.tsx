'use client';

import React, { useState } from 'react';
import { Wallet, Loader2, Mail } from 'lucide-react';
import WalletConnect from '@/src/components/wallet/WalletConnect';
import ThemeToggle from '@/components/ThemeToggle';

export default function LoginPage() {
  const [loginMethod, setLoginMethod] = useState<'social' | 'wallet'>('social');
  const [isLoading, setIsLoading] = useState<string | null>(null);

  const handleSocialLogin = (provider: string) => {
    setIsLoading(provider);
    // Simulate social login - in production this would integrate with your auth provider
    setTimeout(() => {
      setIsLoading(null);
      console.log(`Logging in with ${provider}`);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center px-4 transition-colors duration-200">
      <div className="fixed top-4 right-4">
        <ThemeToggle />
      </div>
      
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/AstraPort_logo.svg" alt="AstraPort Logo" className="w-64 h-auto object-contain" />
        </div>

        {/* Login Card */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-8">
          <h1 className="text-2xl font-bold text-center text-gray-900 dark:text-white mb-2">
            Welcome back
          </h1>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-8">
            Sign in to your AstraPort account
          </p>

          {/* Login Method Toggle */}
          <div className="flex mb-8 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
            <button
              onClick={() => setLoginMethod('social')}
              className={`flex-1 py-2.5 px-4 rounded-md text-sm font-medium transition-all duration-200 ${
                loginMethod === 'social'
                  ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <Mail className="inline-block w-4 h-4 mr-2" />
              Social Login
            </button>
            <button
              onClick={() => setLoginMethod('wallet')}
              className={`flex-1 py-2.5 px-4 rounded-md text-sm font-medium transition-all duration-200 ${
                loginMethod === 'wallet'
                  ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <Wallet className="inline-block w-4 h-4 mr-2" />
              Wallet Login
            </button>
          </div>

          {/* Social Login Options */}
          {loginMethod === 'social' && (
            <div className="space-y-3">
              <button
                onClick={() => handleSocialLogin('google')}
                disabled={isLoading !== null}
                className="w-full flex items-center justify-center gap-3 py-3 px-4 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 disabled:opacity-50"
              >
                {isLoading === 'google' ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : null}
                Continue with Google
              </button>
              
              <button
                onClick={() => handleSocialLogin('github')}
                disabled={isLoading !== null}
                className="w-full flex items-center justify-center gap-3 py-3 px-4 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 disabled:opacity-50"
              >
                {isLoading === 'github' ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : null}
                Continue with GitHub
              </button>
            </div>
          )}

          {/* Wallet Login */}
          {loginMethod === 'wallet' && (
            <div className="text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                Connect your Stellar wallet to sign in securely to your account
              </p>
              <div className="flex justify-center">
                <WalletConnect full={true} />
              </div>
              <div className="mt-6 p-4 bg-stellar-50 dark:bg-stellar-900/20 rounded-lg border border-stellar-200 dark:border-stellar-800">
                <p className="text-xs text-stellar-700 dark:text-stellar-300">
                  <strong>Supported wallets:</strong> Freighter, Albedo, Lobstr, and other Stellar-compatible wallets
                </p>
              </div>
            </div>
          )}

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200 dark:border-gray-700"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white dark:bg-gray-800 text-gray-500">Or continue with</span>
            </div>
          </div>

          {/* Create account link */}
          <p className="text-center text-sm text-gray-600 dark:text-gray-400">
            Don&apos;t have an account?{' '}
            <a href="/waitlist" className="text-stellar-500 hover:text-stellar-600 font-medium">
              Join the waitlist
            </a>
          </p>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-500 dark:text-gray-500 mt-8">
          By signing in, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
}