"use client";

import { TopAppBar } from "@/components/layout/TopAppBar";
import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";

export default function QuizResultsScreen() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-surface pb-24 pt-16">
      <TopAppBar />

      <main className="max-w-md mx-auto md:max-w-3xl px-4 py-8">
        
        {/* Editorial Header */}
        <section className="mb-12 text-center md:text-left">
          <h1 className="font-headline font-black text-4xl text-primary mb-2">Performance Summary</h1>
          <p className="text-on-surface-variant font-medium">UPSC Prelims Mock: Indian Economy & Governance</p>
        </section>

        {/* Score Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12 items-center">
          
          {/* Left - Score Circle */}
          <div className="md:col-span-5 flex justify-center">
            <div className="relative w-64 h-64 flex items-center justify-center">
              {/* SVG Ring */}
              <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                <circle cx="128" cy="128" r="110" className="stroke-surface-container-high fill-none" strokeWidth="16" />
                <circle 
                  cx="128" cy="128" r="110" 
                  className="stroke-primary fill-none transition-all duration-1000 ease-out" 
                  strokeWidth="16" 
                  strokeDasharray="691" 
                  strokeDashoffset={691 - (691 * 0.85)} 
                  strokeLinecap="round" 
                />
              </svg>
              <div className="text-center z-10">
                <span className="font-headline font-black text-6xl text-primary leading-none block mb-1">85%</span>
                <span className="text-[10px] font-bold text-outline uppercase tracking-widest">EFFICIENCY</span>
              </div>
            </div>
          </div>

          {/* Right - Meta Data */}
          <div className="md:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-bold text-outline uppercase tracking-wider mb-1">Candidate Rank</p>
              <h2 className="font-headline font-bold text-3xl text-primary">High Distinction</h2>
            </div>
            
            <div className="flex gap-1 text-on-tertiary-container">
              <span className="material-symbols-outlined filled text-2xl">star</span>
              <span className="material-symbols-outlined filled text-2xl">star</span>
              <span className="material-symbols-outlined text-2xl text-outline-variant">star</span>
            </div>

            <div className="bg-surface-container-low border-l-4 border-on-tertiary-container p-4 rounded-xl shadow-sm">
              <div className="flex items-center gap-2 mb-1">
                <span className="material-symbols-outlined text-tertiary filled text-[16px]">psychology</span>
                <span className="font-bold text-xs uppercase tracking-wider text-primary">AI Insight</span>
              </div>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Excellent grasp of core monetary concepts. You struggled slightly with recent constitutional amendments. Focus your revision on Polity GS-II.
              </p>
            </div>
          </div>
        </div>

        {/* Bento Insight Grid */}
        <div className="grid grid-cols-2 gap-4 mb-12">
          <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-outline-variant/10 flex flex-col items-center text-center">
            <span className="material-symbols-outlined text-[32px] text-primary mb-2">timer</span>
            <span className="text-xs uppercase tracking-widest font-bold text-outline mb-1">Total Time</span>
            <span className="font-headline font-black text-xl text-on-surface">42m 12s</span>
          </div>
          <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-outline-variant/10 flex flex-col items-center text-center">
            <span className="material-symbols-outlined text-[32px] text-emerald-500 mb-2">check_circle</span>
            <span className="text-xs uppercase tracking-widest font-bold text-outline mb-1">Accuracy</span>
            <span className="font-headline font-black text-xl text-on-surface">17/20 Correct</span>
          </div>
        </div>

        {/* Knowledge Fragment */}
        <div className="bg-surface-container-highest/50 backdrop-blur-sm border border-outline-variant/15 rounded-2xl p-6 mb-12">
          <div className="flex items-center gap-2 mb-3">
            <span className="material-symbols-outlined text-tertiary filled text-[20px]">auto_awesome</span>
            <span className="font-headline font-bold text-sm text-primary uppercase tracking-wide">Next Recommended Topic</span>
          </div>
          <h3 className="font-bold text-on-surface text-lg mb-2">Fiscal Responsibility and Budget Management Act</h3>
          <p className="text-sm text-on-surface-variant">Based on your answers, reviewing the FRBM Act parameters will strengthen your macroeconomics foundation.</p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4">
          <Button fullWidth size="lg" className="py-5" onClick={() => router.push('/home')}>
            Review Answers
          </Button>
          <Button fullWidth size="lg" variant="secondary" onClick={() => router.push('/home')}>
            Back to Home
          </Button>
        </div>

      </main>
    </div>
  );
}
