'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiClient } from '@/lib/api';

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError('Please enter your email and password.');
      return;
    }
    setIsLoading(true);
    try {
      const response = await apiClient.login(email, password);
      if (response.success) {
        router.push('/admin/dashboard');
      } else {
        setError(response.message || 'Login failed.');
      }
    } catch (err: any) {
      setError(err.message || 'Invalid credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl min-h-screen bg-zinc-950 flex items-center justify-center py-8 px-4">
      {/* Container: w-full on mobile, fixed max-width on larger screens */}
      <div className="w-full ">
        
        {/* Main Card */}
        <div className="flex flex-col md:flex-row rounded-xl overflow-hidden border border-zinc-800 bg-zinc-900 shadow-2xl">
          
          {/* Film Strip Sidebar: Hidden on mobile for better space, visible on MD+ */}
          <div className="hidden md:flex w-10 flex-shrink-0 bg-zinc-950 flex-col items-center justify-between py-4 border-r border-zinc-800">
            <div className="flex flex-col gap-1.5">
              {[...Array(4)].map((_, i) => <div key={`top-${i}`} className="w-5 h-3.5 rounded-sm bg-zinc-900 border border-zinc-700" />)}
            </div>
            <span className="text-amber-600/50 font-light text-[9px] tracking-[0.3em] rotate-180" style={{ writingMode: 'vertical-rl' }}>
              PORTFOLIO
            </span>
            <div className="flex flex-col gap-1.5">
              {[...Array(4)].map((_, i) => <div key={`bot-${i}`} className="w-5 h-3.5 rounded-sm bg-zinc-900 border border-zinc-700" />)}
            </div>
          </div>

          {/* Form Body */}
          <div className="flex-1 px-6 py-8 md:px-8 md:py-9">
            <p className="text-amber-600 text-[10px] tracking-[0.4em] font-medium mb-1.5 uppercase">Cinematographer</p>
            <h1 className="text-zinc-100 font-light text-2xl md:text-[26px] mb-6 font-serif">Admin Access</h1>
            <div className="h-px bg-zinc-800 mb-7" />

            <form onSubmit={handleLogin} className="space-y-5">
              {/* Email */}
              <div>
                <label className="block text-[11px] font-medium tracking-[0.15em] text-zinc-400 mb-2">EMAIL</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-zinc-800 border border-zinc-700 text-zinc-100 rounded-lg px-4 py-3 text-sm outline-none focus:border-amber-600 transition-all"
                  placeholder="admin@example.com"
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-[11px] font-medium tracking-[0.15em] text-zinc-400 mb-2">PASSWORD</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-zinc-800 border border-zinc-700 text-zinc-100 rounded-lg px-4 py-3 text-sm outline-none focus:border-amber-600 transition-all"
                    placeholder="••••••••"
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-3 text-zinc-500 text-[10px]">
                    {showPassword ? 'HIDE' : 'SHOW'}
                  </button>
                </div>
              </div>

              {error && <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs p-3 rounded-lg">{error}</div>}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 rounded-lg text-[11px] font-medium tracking-[0.2em] bg-zinc-50 text-zinc-950 hover:bg-white transition-all disabled:opacity-50"
              >
                {isLoading ? 'SIGNING IN...' : 'SIGN IN'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}