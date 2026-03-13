'use client';

import { Search, Bell, Menu } from 'lucide-react';
import { useTenantStore } from '@/store/useTenantStore';

export function TopNav() {
  const { department } = useTenantStore();

  return (
    <header className="h-16 flex items-center justify-between px-6 border-b border-white/10 bg-black/40 backdrop-blur-md relative z-20">
      <div className="flex items-center gap-4">
        <button className="md:hidden text-gray-400 hover:text-white">
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-400">Dashboard</span>
          <span className="text-gray-600">/</span>
          <span className="text-sm font-medium text-white">{department}</span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-gray-400 hover:bg-white/10 transition-colors">
          <Search className="w-4 h-4" />
          <span>Search or command...</span>
          <kbd className="hidden sm:inline-block px-1.5 py-0.5 rounded bg-black/50 border border-white/10 text-[10px] font-medium font-mono">
            Cmd K
          </kbd>
        </button>

        <button className="relative text-gray-400 hover:text-white transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-red-500 border-2 border-black" />
        </button>
      </div>
    </header>
  );
}
