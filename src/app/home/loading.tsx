import { TopAppBar } from "@/components/layout/TopAppBar";
import { BottomNavBar } from "@/components/layout/BottomNavBar";

export default function HomeLoading() {
  return (
    <div className="min-h-screen bg-background pb-24 pt-16">
      <TopAppBar />

      <main className="max-w-md mx-auto md:max-w-2xl px-4 py-6 space-y-8">
        
        {/* Greeting Section Skeleton */}
        <section className="relative">
          <div className="w-64 h-8 rounded animate-shimmer mb-2" />
          <div className="w-48 h-4 rounded animate-shimmer" />
          <div className="w-24 h-4 rounded animate-shimmer mt-4" />
        </section>

        {/* Horizontal Filter Tabs Skeleton */}
        <section className="flex gap-2 overflow-hidden">
          <div className="w-20 h-9 rounded-full animate-shimmer shrink-0" />
          <div className="w-24 h-9 rounded-full animate-shimmer shrink-0" />
          <div className="w-20 h-9 rounded-full animate-shimmer shrink-0" />
          <div className="w-28 h-9 rounded-full animate-shimmer shrink-0" />
        </section>

        {/* 5-Minute Briefing Card Skeleton */}
        <section className="h-32 rounded-xl animate-shimmer border-l-4 border-outline-variant/30" />

        {/* News Article Feed Skeletons */}
        <section className="space-y-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="bg-surface-container-lowest rounded-xl p-6 relative overflow-hidden shadow-sm border border-outline-variant/10">
              <div className="flex justify-between items-center mb-4">
                <div className="w-24 h-6 rounded-full animate-shimmer" />
                <div className="w-16 h-4 rounded animate-shimmer" />
              </div>

              <div className="w-full h-6 rounded animate-shimmer mb-2" />
              <div className="w-3/4 h-6 rounded animate-shimmer mb-4" />

              <div className="w-full h-4 rounded animate-shimmer mb-2" />
              <div className="w-full h-4 rounded animate-shimmer mb-2" />
              <div className="w-2/3 h-4 rounded animate-shimmer mb-5" />

              <div className="border-t border-outline-variant/10 pt-4 flex justify-between items-center">
                <div className="w-16 h-4 rounded animate-shimmer" />
                <div className="flex gap-4">
                  <div className="w-6 h-6 rounded-full animate-shimmer" />
                  <div className="w-6 h-6 rounded-full animate-shimmer" />
                </div>
              </div>
            </div>
          ))}
        </section>

      </main>

      <BottomNavBar />
    </div>
  );
}
