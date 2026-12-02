"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";

export default function SplashScreen() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-surface-container-lowest flex flex-col max-w-md mx-auto relative overflow-hidden">
      {/* Top 66% - Illustration Area */}
      <div className="flex-grow relative bg-gradient-to-br from-primary-fixed/40 to-surface-container-low/40 flex items-center justify-center">
        {/* Decorative Blurs */}
        <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-tertiary-fixed-dim/20 rounded-full blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-10%] w-64 h-64 bg-primary-fixed/30 rounded-full blur-3xl" />
        
        {/* Monogram */}
        <div className="absolute top-6 left-6 font-headline font-black text-4xl text-primary opacity-10">
          EP
        </div>
        
        {/* Mock Illustration */}
        <div className="relative z-10 w-64 h-64 bg-surface-variant rounded-2xl flex items-center justify-center overflow-hidden border-4 border-white shadow-2xl">
          <span className="material-symbols-outlined text-7xl text-primary/40">
            menu_book
          </span>
          <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent" />
        </div>
      </div>

      {/* Bottom 34% - Content Area */}
      <div className="h-[34vh] min-h-[300px] bg-surface-container-lowest p-8 flex flex-col justify-between relative z-20 rounded-t-3xl -mt-6">
        <div className="space-y-3">
          <h1 className="font-onboarding font-bold text-[28px] leading-tight text-primary tracking-tight">
            Stop wasting 90 minutes. Get exam-ready in 5.
          </h1>
          <p className="font-body text-base text-on-surface-variant">
            AI-filtered current affairs, personalised for your exam.
          </p>
        </div>

        <div className="space-y-8">
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-8 rounded-full bg-primary" />
            <div className="h-1.5 w-1.5 rounded-full bg-outline-variant" />
            <div className="h-1.5 w-1.5 rounded-full bg-outline-variant" />
            <div className="h-1.5 w-1.5 rounded-full bg-outline-variant" />
          </div>
          
          <Button 
            fullWidth 
            size="lg" 
            onClick={() => router.push('/onboarding/exam')}
          >
            Get Started
          </Button>
        </div>
      </div>
    </main>
  );
}
