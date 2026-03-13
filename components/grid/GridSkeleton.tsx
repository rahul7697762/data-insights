import { Skeleton } from "@/components/ui/skeleton";

export function GridSkeleton() {
  return (
    <div className="flex flex-col gap-4 border border-white/10 rounded-xl bg-black/40 backdrop-blur-md overflow-hidden h-full">
      {/* Toolbar Skeleton */}
      <div className="p-4 border-b border-white/10 flex items-center gap-4">
        <Skeleton className="h-10 w-72" />
        <Skeleton className="h-10 w-32 ml-auto" />
      </div>
      
      {/* Table Header Skeleton */}
      <div className="w-full flex border-b border-white/10 bg-black/90 p-4 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex-1">
            <Skeleton className="h-6 w-24" />
          </div>
        ))}
      </div>

      {/* Table Body Skeleton */}
      <div className="flex-1 p-4 space-y-4">
        {Array.from({ length: 10 }).map((_, rowIdx) => (
          <div key={rowIdx} className="flex gap-4 w-full">
            {Array.from({ length: 6 }).map((_, colIdx) => (
              <div key={colIdx} className="flex-1">
                <Skeleton className={`h-4 w-${Math.floor(Math.random() * 3 + 1) * 10}`} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
