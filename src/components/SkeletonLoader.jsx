import { useApp } from "../context/AppContext";

export function SkeletonCard() {
  const { theme } = useApp();
  const isDark = theme === "dark";
  return (
    <div className={`rounded-xl border p-5 ${isDark ? "border-white/10 bg-[#161920]" : "border-black/[0.08] bg-white"}`}>
      <div className="flex items-center gap-3 mb-4">
        <div className="skeleton w-24 h-3" />
        <div className="skeleton w-16 h-3 ml-auto" />
      </div>
      <div className="space-y-3">
        <div className="skeleton w-full h-3" />
        <div className="skeleton w-3/4 h-3" />
        <div className="skeleton w-1/2 h-3" />
      </div>
    </div>
  );
}

export function SkeletonListItem() {
  return (
    <div className="px-5 py-4 flex items-start gap-4">
      <div className="flex flex-col items-center gap-1">
        <div className="skeleton w-6 h-3" />
        <div className="skeleton w-6 h-6 rounded" />
      </div>
      <div className="flex-1 space-y-2">
        <div className="flex items-center gap-2">
          <div className="skeleton w-8 h-4 rounded" />
          <div className="skeleton w-48 h-3" />
        </div>
        <div className="skeleton w-full h-3" />
        <div className="skeleton w-20 h-2" />
      </div>
      <div className="flex flex-col gap-2">
        <div className="skeleton w-16 h-7 rounded" />
        <div className="skeleton w-16 h-7 rounded" />
      </div>
    </div>
  );
}

export function SkeletonMetrics() {
  const { theme } = useApp();
  const isDark = theme === "dark";
  return (
    <div className={`rounded-xl border overflow-hidden ${isDark ? "border-white/10 bg-[#161920]" : "border-black/[0.08] bg-white"}`}>
      <div className={`px-5 py-3 border-b ${isDark ? "border-white/[0.06]" : "border-black/[0.06]"}`}>
        <div className="skeleton w-32 h-3 mb-1" />
        <div className="skeleton w-24 h-2" />
      </div>
      <div className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 divide-x ${isDark ? "divide-white/[0.04]" : "divide-black/[0.06]"}`}>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="px-4 py-3.5 space-y-2">
            <div className="skeleton w-16 h-2" />
            <div className="skeleton w-12 h-4" />
            <div className="skeleton w-10 h-2" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function SkeletonCounter() {
  const { theme } = useApp();
  const isDark = theme === "dark";
  return (
    <div className={`rounded-xl border p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 ${isDark ? "border-white/10 bg-[#161920]" : "border-black/[0.08] bg-white"}`}>
      <div className="space-y-2">
        <div className="skeleton w-32 h-3" />
        <div className="skeleton w-48 h-2" />
      </div>
      <div className="skeleton w-20 h-14" />
      <div className="skeleton w-48 h-10 hidden md:block" />
      <div className="space-y-2 flex flex-col items-end">
        <div className="skeleton w-20 h-6 rounded-full" />
        <div className="skeleton w-16 h-2" />
      </div>
    </div>
  );
}
