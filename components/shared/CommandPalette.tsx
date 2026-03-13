'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Command } from 'cmdk';
import { Search, Building2, MonitorDot, Brain } from 'lucide-react';
import { useTenantStore } from '@/store/useTenantStore';
import { cn } from '@/lib/utils';

export function CommandPalette() {
  const [open, setOpen] = React.useState(false);
  const router = useRouter();
  const { setDepartment } = useTenantStore();

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  const runCommand = React.useCallback((command: () => unknown) => {
    setOpen(false);
    command();
  }, []);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] bg-black/60 backdrop-blur-sm sm:items-center sm:pt-0">
      <Command 
        className="w-[90vw] max-w-[600px] rounded-xl border border-white/10 bg-zinc-950 shadow-2xl overflow-hidden"
        onInput={(e) => console.log(e)}
        shouldFilter={true}
      >
        <div className="flex items-center border-b border-white/10 px-3" cmdk-input-wrapper="">
          <Search className="mr-2 h-5 w-5 shrink-0 text-gray-400" />
          <Command.Input 
            autoFocus
            className="flex h-12 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-gray-500 text-white disabled:cursor-not-allowed disabled:opacity-50"
            placeholder="Type a command or search..."
          />
        </div>
        <Command.List className="max-h-[300px] overflow-y-auto overflow-x-hidden p-2 custom-scrollbar text-white">
          <Command.Empty className="py-6 text-center text-sm text-gray-500 text-white">
            No results found.
          </Command.Empty>
          
          <Command.Group heading="Navigation" className="px-2 text-xs font-semibold text-gray-400 py-2">
            <Command.Item 
              onSelect={() => runCommand(() => router.push('/dashboard'))}
              className="flex items-center gap-2 px-2 py-2 text-sm rounded-md cursor-pointer hover:bg-[var(--tenant-accent)]/20 hover:text-[var(--tenant-accent)] aria-selected:bg-white/10 transition-colors"
            >
              <MonitorDot className="h-4 w-4" />
              <span>Go to Dashboard</span>
            </Command.Item>
            <Command.Item 
              onSelect={() => runCommand(() => router.push('/dashboard/settings'))}
              className="flex items-center gap-2 px-2 py-2 text-sm rounded-md cursor-pointer hover:bg-[var(--tenant-accent)]/20 hover:text-[var(--tenant-accent)] aria-selected:bg-white/10 transition-colors"
            >
              <Building2 className="h-4 w-4" />
              <span>Settings</span>
            </Command.Item>
          </Command.Group>

          <Command.Group heading="Switch Department" className="px-2 text-xs font-semibold text-gray-400 py-2">
            <Command.Item 
              onSelect={() => runCommand(() => setDepartment('Ministry of Agriculture'))}
              className="flex items-center gap-2 px-2 py-2 text-sm rounded-md cursor-pointer hover:bg-green-500/20 hover:text-green-500 aria-selected:bg-white/10 transition-colors"
            >
              <Building2 className="h-4 w-4" />
              <span>Ministry of Agriculture</span>
            </Command.Item>
            <Command.Item 
              onSelect={() => runCommand(() => setDepartment('Ministry of Health'))}
              className="flex items-center gap-2 px-2 py-2 text-sm rounded-md cursor-pointer hover:bg-blue-500/20 hover:text-blue-500 aria-selected:bg-white/10 transition-colors"
            >
              <Building2 className="h-4 w-4" />
              <span>Ministry of Health</span>
            </Command.Item>
            <Command.Item 
              onSelect={() => runCommand(() => setDepartment('Ministry of Education'))}
              className="flex items-center gap-2 px-2 py-2 text-sm rounded-md cursor-pointer hover:bg-orange-500/20 hover:text-orange-500 aria-selected:bg-white/10 transition-colors"
            >
              <Building2 className="h-4 w-4" />
              <span>Ministry of Education</span>
            </Command.Item>
          </Command.Group>

          <Command.Group heading="AI Actions" className="px-2 text-xs font-semibold text-gray-400 py-2">
            <Command.Item 
              onSelect={() => runCommand(() => {})}
              className="flex items-center gap-2 px-2 py-2 text-sm rounded-md cursor-pointer text-purple-400 hover:bg-purple-500/20 aria-selected:bg-white/10 transition-colors"
            >
              <Brain className="h-4 w-4" />
              <span>Analyze active dataset with Gemini</span>
            </Command.Item>
          </Command.Group>
        </Command.List>
      </Command>
    </div>
  );
}
