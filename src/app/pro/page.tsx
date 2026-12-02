"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";

const FEATURES = [
  { name: 'Daily headlines', free: '✅', pro: '✅' },
  { name: 'Exam filtering', free: 'Limited', pro: '✅' },
  { name: 'Voice playback', free: '❌', pro: '✅' },
  { name: 'Language support', free: 'Hindi/Eng', pro: '12+ Languages' },
  { name: 'Offline PDF export', free: '❌', pro: '✅' },
  { name: 'Weekly quizzes', free: '3 Max', pro: 'Unlimited' }
];

export default function ProModalScreen() {
  const router = useRouter();

  return (
    <div className="fixed inset-0 bg-surface overflow-y-auto z-[100] flex flex-col">
      {/* Sticky Header */}
      <header className="sticky top-0 left-0 right-0 h-16 bg-surface/90 backdrop-blur-md z-50 px-6 flex items-center justify-between border-b border-outline-variant/10">
        <span className="font-headline font-black text-primary text-xl">ExamPulse AI</span>
        <button onClick={() => router.back()} className="text-outline hover:text-on-surface">
          <span className="material-symbols-outlined text-[28px]">close</span>
        </button>
      </header>

      <main className="flex-grow max-w-2xl mx-auto px-4 py-8 pb-24 w-full">
        {/* Hero Section */}
        <section className="text-center mb-10">
          <h1 className="font-headline font-extrabold text-4xl md:text-5xl tracking-tighter text-primary mb-4 leading-tight">
            Unlock your full CA potential.
          </h1>
          <p className="text-on-surface-variant font-medium text-base md:text-lg leading-relaxed max-w-xl mx-auto">
            Join 10,000+ top aspirants using AI-powered insights to crack the toughest competitive exams with surgical precision.
          </p>
        </section>

        {/* Feature Comparison Table */}
        <div className="bg-surface-container-low rounded-xl p-2 mb-10 border border-outline-variant/10 shadow-sm overflow-hidden">
          <div className="grid grid-cols-3 p-3 border-b border-outline-variant/10 text-xs font-bold uppercase tracking-wider text-outline">
            <div className="col-span-1">Features</div>
            <div className="text-center">Free</div>
            <div className="text-center text-primary">Pro</div>
          </div>
          <div className="divide-y divide-outline-variant/5">
            {FEATURES.map((feat, i) => (
              <div key={i} className="grid grid-cols-3 p-3 items-center text-sm">
                <div className="col-span-1 font-semibold text-on-surface">{feat.name}</div>
                <div className="text-center text-on-surface-variant">{feat.free}</div>
                <div className="text-center font-bold text-primary">{feat.pro}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Subscription Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {/* Monthly */}
          <div className="bg-surface-container-lowest border border-outline-variant/20 rounded-xl p-5 text-center relative hover:border-primary/50 transition-colors cursor-pointer">
            <h3 className="font-headline font-bold text-on-surface mb-1">Monthly</h3>
            <p className="font-black text-2xl text-primary mb-1">₹199<span className="text-xs text-outline font-medium">/mo</span></p>
          </div>
          
          {/* Annual (Anchor) */}
          <div className="bg-primary-fixed/10 border-2 border-primary rounded-xl p-5 text-center relative shadow-lg shadow-primary/5 cursor-pointer transform md:-translate-y-2">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-tertiary-fixed-dim text-on-tertiary-container text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full whitespace-nowrap shadow-sm">
              Most Popular
            </div>
            <h3 className="font-headline font-bold text-on-surface mb-1 mt-2">Annual</h3>
            <p className="font-black text-2xl text-primary mb-1">₹1499<span className="text-xs text-outline font-medium">/yr</span></p>
            <p className="text-[10px] font-bold text-emerald-600">₹125/month</p>
          </div>

          {/* Quarterly */}
          <div className="bg-surface-container-lowest border border-outline-variant/20 rounded-xl p-5 text-center relative hover:border-primary/50 transition-colors cursor-pointer">
            <h3 className="font-headline font-bold text-on-surface mb-1">Quarterly</h3>
            <p className="font-black text-2xl text-primary mb-1">₹499<span className="text-xs text-outline font-medium">/qtr</span></p>
            <p className="text-[10px] text-outline font-medium">₹166/month</p>
          </div>
        </div>

        {/* Subscribe CTA */}
        <Button fullWidth size="lg" className="mb-6 shadow-xl shadow-primary/20">
          Start 7-Day Free Trial
        </Button>

        {/* Footer Note */}
        <div className="flex justify-center gap-6 text-xs text-outline font-medium">
          <button className="hover:text-primary transition-colors">Restore purchase</button>
          <button className="hover:text-primary transition-colors">Privacy</button>
          <button className="hover:text-primary transition-colors">Terms</button>
        </div>
      </main>
    </div>
  );
}
