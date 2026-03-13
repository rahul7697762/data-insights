'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTenantStore } from '@/store/useTenantStore';
import { cn } from '@/lib/utils';
import { LayoutDashboard, Users, HeartPulse, Wheat, BookOpen, Settings } from 'lucide-react';

const departments = [
  { name: 'Ministry of Agriculture', icon: Wheat },
  { name: 'Ministry of Health', icon: HeartPulse },
  { name: 'Ministry of Education', icon: BookOpen },
] as const;

const navItems = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Users', href: '/dashboard/users', icon: Users },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const { department, setDepartment, themeClass } = useTenantStore();

  return (
    <div className={cn("w-64 border-r border-white/10 bg-black/50 backdrop-blur-xl h-screen flex flex-col transition-colors duration-500", themeClass)}>
      {/* Brand Header */}
      <div className="h-16 flex items-center px-6 border-b border-white/10">
        <h1 className="text-xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[var(--tenant-accent)] animate-pulse" />
          Bharat-Insight
        </h1>
      </div>

      {/* Tenant Switcher */}
      <div className="p-4 border-b border-white/10">
        <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider mb-3 px-2">Active Department</p>
        <div className="space-y-1">
          {departments.map((dept) => {
            const Icon = dept.icon;
            const isActive = department === dept.name;
            return (
              <button
                key={dept.name}
                onClick={() => setDepartment(dept.name)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300",
                  isActive 
                    ? "bg-[var(--tenant-accent)]/20 text-[var(--tenant-accent)] border border-[var(--tenant-accent)]/30 shadow-[0_0_15px_rgba(var(--tenant-accent),0.1)]" 
                    : "text-gray-400 hover:bg-white/5 hover:text-gray-200"
                )}
              >
                <Icon className={cn("w-4 h-4", isActive ? "text-[var(--tenant-accent)]" : "")} />
                <span className="truncate">{dept.name.replace('Ministry of ', '')}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1 custom-scrollbar">
        <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider mb-3 px-3 mt-2">Menu</p>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-white/10 text-white"
                  : "text-gray-400 hover:bg-white/5 hover:text-gray-200"
              )}
            >
              <Icon className="w-4 h-4" />
              {item.name}
            </Link>
          );
        })}
      </div>

      {/* User Footer */}
      <div className="p-4 border-t border-white/10 flex items-center gap-3 hover:bg-white/5 transition-colors cursor-pointer">
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[var(--tenant-accent)] to-gray-600 flex items-center justify-center text-xs font-bold">
          A
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-medium text-white">Analyst Demo</span>
          <span className="text-xs text-gray-500">View Only</span>
        </div>
      </div>
    </div>
  );
}
