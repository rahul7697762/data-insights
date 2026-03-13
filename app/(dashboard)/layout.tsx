import { Sidebar } from "@/components/shared/Sidebar";
import { TopNav } from "@/components/shared/TopNav";
import { CommandPalette } from "@/components/shared/CommandPalette";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-black text-white selection:bg-[var(--tenant-accent)] selection:text-white">
      <Sidebar />
      <main className="flex-1 flex flex-col overflow-hidden relative">
        <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-[var(--tenant-accent)]/10 to-transparent pointer-events-none transition-colors duration-1000 z-0" />
        <TopNav />
        <div className="flex-1 overflow-y-auto custom-scrollbar relative z-10 w-full">
          {children}
        </div>
      </main>
      <CommandPalette />
    </div>
  );
}
