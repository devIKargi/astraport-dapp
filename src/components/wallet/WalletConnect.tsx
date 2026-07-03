'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Wallet, Loader2, ChevronDown, LogOut, ExternalLink, Copy, Check } from 'lucide-react';
import { useWalletStore } from '@/src/store';
import type { WalletAccount } from '@/src/types';

function shortAddr(a: string | null): string {
  return a ? `${a.slice(0, 6)}...${a.slice(-6)}` : '';
}

export default function WalletConnect({ full = false }: { full?: boolean }) {
  const { connected, account, connect, disconnect } = useWalletStore();
  const [connecting, setConnecting] = useState(false);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const handleConnect = () => {
    setConnecting(true);
    // Simulate wallet connection - in production this would integrate with Freighter
    setTimeout(() => {
      // Create a mock account for demonstration
      const mockAccount: WalletAccount = {
        publicKey: 'GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4AQN5QZTBDMKZ6JU',
        accountId: 'GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4AQN5QZTBDMKZ6JU',
        network: 'public'
      };
      connect(mockAccount);
      setConnecting(false);
    }, 800);
  };

  if (!connected) {
    return (
      <button
        onClick={handleConnect}
        disabled={connecting}
        className={`inline-flex items-center justify-center gap-2 rounded-lg bg-stellar-500 px-4 py-2 text-white hover:bg-stellar-600 transition-colors duration-200 disabled:opacity-50 ${full ? 'w-full py-3 text-base' : ''}`}
      >
        {connecting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wallet className="h-4 w-4" />}
        {connecting ? 'Connecting...' : 'Connect Wallet'}
      </button>
    );
  }

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-sm font-medium text-gray-900 transition hover:bg-gray-50 shadow-sm"
      >
        <span className="h-2 w-2 rounded-full bg-cyan-500 shadow-lg shadow-cyan-500/50" />
        <span className="font-mono text-xs tracking-tight">{shortAddr(account?.publicKey || null)}</span>
        <ChevronDown className="h-4 w-4 text-gray-500" />
      </button>
      {open && (
        <div className="absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-xl border border-gray-200 bg-white p-1 shadow-2xl backdrop-blur-xl">
          <div className="px-3 py-2 text-xs text-gray-500">Connected wallet</div>
          <button
            onClick={() => {
              if (account?.publicKey) {
                navigator.clipboard?.writeText(account.publicKey);
                setCopied(true);
                setTimeout(() => setCopied(false), 1200);
              }
            }}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-900 hover:bg-gray-100"
          >
            {copied ? <Check className="h-4 w-4 text-cyan-500" /> : <Copy className="h-4 w-4" />} Copy address
          </button>
          <a
            href={`https://stellar.expert/explorer/public/account/${account?.publicKey ?? ''}`}
            target="_blank"
            rel="noreferrer"
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-900 hover:bg-gray-100"
          >
            <ExternalLink className="h-4 w-4" /> View on explorer
          </a>
          <div className="my-1 h-px bg-gray-100" />
          <button
            onClick={() => { setOpen(false); disconnect(); }}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50"
          >
            <LogOut className="h-4 w-4" /> Disconnect
          </button>
        </div>
      )}
    </div>
  );
}