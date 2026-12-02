"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/components/ui/Button";

const EXAMS = [
  { id: 'upsc', name: 'UPSC', subtitle: 'Civil Services', icon: 'account_balance' },
  { id: 'ssc_cgl', name: 'SSC CGL', subtitle: 'Combined Graduate', icon: 'school' },
  { id: 'ssc_chsl', name: 'SSC CHSL', subtitle: 'Higher Secondary', icon: 'work' },
  { id: 'banking', name: 'Banking IBPS/SBI', subtitle: 'PO & Clerk', icon: 'payments' },
  { id: 'railways', name: 'Railways RRB', subtitle: 'NTPC & Group D', icon: 'train' },
  { id: 'state_pcs', name: 'State PCS', subtitle: 'Public Service', icon: 'map' },
  { id: 'defence', name: 'Defence Exams', subtitle: 'NDA / CDS / AFCAT', icon: 'shield' },
  { id: 'general', name: 'General CA', subtitle: 'Daily Affairs', icon: 'newspaper' },
];

export default function ExamSelectionScreen() {
  const router = useRouter();
  const { selectedExams, toggleExam } = useAppStore();

  return (
    <main className="min-h-screen bg-surface flex flex-col max-w-md mx-auto relative">
      {/* Decorative blurs */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary-fixed-dim/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-tertiary-fixed-dim/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="pt-12 px-6 pb-6 flex justify-between items-baseline relative z-10">
        <h1 className="font-headline font-black text-primary text-xl">ExamPulse AI</h1>
        <span className="font-body text-sm text-on-surface-variant font-medium">Step 2 of 4</span>
      </div>

      {/* Content */}
      <div className="px-6 flex-grow flex flex-col relative z-10">
        <h2 className="font-headline font-bold text-[22px] text-on-surface leading-tight mb-2">
          Which exam are you preparing for?
        </h2>
        <p className="font-body text-on-surface-variant text-sm mb-8">
          Select one or more categories to personalize your AI-curated study material.
        </p>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-4 pb-32">
          {EXAMS.map(exam => {
            const isSelected = selectedExams.includes(exam.id);
            return (
              <button
                key={exam.id}
                onClick={() => toggleExam(exam.id)}
                className={cn(
                  "p-5 rounded-xl flex flex-col items-start relative text-left transition-all",
                  isSelected 
                    ? "bg-primary-container border-2 border-primary text-white"
                    : "bg-surface-container-lowest border border-outline-variant hover:bg-surface-container-low text-on-surface"
                )}
              >
                {isSelected && (
                  <span className="material-symbols-outlined filled absolute top-3 right-3 text-primary bg-white rounded-full text-lg shadow-sm">
                    check_circle
                  </span>
                )}
                <span className={cn(
                  "material-symbols-outlined text-[28px] mb-3",
                  isSelected ? "text-white" : "text-primary"
                )}>
                  {exam.icon}
                </span>
                <span className={cn("font-headline font-bold text-base", isSelected && "text-white")}>
                  {exam.name}
                </span>
                <span className={cn(
                  "text-[10px] uppercase tracking-widest mt-1",
                  isSelected ? "text-primary-fixed" : "text-on-surface-variant"
                )}>
                  {exam.subtitle}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Sticky Section */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-gradient-to-t from-surface via-surface to-transparent pt-12 pb-8 px-6 z-20">
        <div className="flex flex-col items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-outline-variant" />
            <div className="h-1.5 w-8 rounded-full bg-tertiary-fixed-dim" />
            <div className="h-1.5 w-1.5 rounded-full bg-outline-variant" />
            <div className="h-1.5 w-1.5 rounded-full bg-outline-variant" />
          </div>
          
          <div className="w-full space-y-4 text-center">
            <Button 
              fullWidth 
              size="lg" 
              onClick={() => router.push('/onboarding/language')}
              disabled={selectedExams.length === 0}
              className="group"
            >
              Continue Journey
              <span className="material-symbols-outlined ml-2 group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </Button>
            <button 
              className="text-sm font-semibold text-primary/70 hover:text-primary transition-colors"
              onClick={() => router.push('/onboarding/language')}
            >
              Skip for now
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
