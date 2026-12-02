"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/components/ui/Button";

const LANGUAGES = [
  { id: 'English', name: 'English' },
  { id: 'Hindi', name: 'Hindi (हिंदी)' }
];

export default function LanguageSelectionScreen() {
  const router = useRouter();
  const { preferredLanguage, setLanguage } = useAppStore();

  return (
    <main className="min-h-screen bg-surface flex flex-col max-w-md mx-auto relative overflow-hidden">
      {/* Decorative corner element */}
      <div className="absolute top-[-5%] right-[-5%] w-32 h-32 bg-primary transform rotate-45 opacity-10 pointer-events-none" />

      {/* Header */}
      <div className="pt-12 px-6 pb-6 flex justify-between items-baseline">
        <div className="w-8" /> {/* spacer */}
        <span className="font-body text-sm text-on-surface-variant font-medium">Step 3 of 4</span>
      </div>

      {/* Content */}
      <div className="px-6 flex-grow flex flex-col relative z-10 pt-8">
        <div className="w-12 h-1 bg-tertiary rounded-full mb-6" />
        <h2 className="font-onboarding font-semibold text-[22px] text-primary leading-tight mb-10">
          Choose your preferred language.
        </h2>

        <div className="space-y-4">
          {LANGUAGES.map(lang => {
            const isSelected = preferredLanguage === lang.id;
            return (
              <button
                key={lang.id}
                onClick={() => setLanguage(lang.id)}
                className={cn(
                  "w-full p-5 flex items-center justify-between text-left transition-all",
                  isSelected 
                    ? "bg-surface-container-lowest border-l-[3px] border-primary rounded-r-xl"
                    : "bg-surface-container-low border-l-[3px] border-transparent rounded-r-xl hover:bg-surface-container-lowest"
                )}
              >
                <span className="font-headline font-bold text-lg text-on-surface">
                  {lang.name}
                </span>
                <div className={cn(
                  "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors",
                  isSelected ? "border-primary bg-primary" : "border-outline-variant"
                )}>
                  {isSelected && <div className="w-2.5 h-2.5 bg-white rounded-full" />}
                </div>
              </button>
            );
          })}
        </div>
        <p className="text-[12px] text-on-surface-variant/80 mt-6 font-medium">
          More languages coming soon.
        </p>
      </div>

      {/* Bottom Sticky Section */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-gradient-to-t from-surface via-surface to-transparent pt-12 pb-8 px-6 z-20">
        <div className="flex flex-col items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-outline-variant" />
            <div className="h-1.5 w-1.5 rounded-full bg-outline-variant" />
            <div className="h-1.5 w-8 rounded-full bg-primary" />
            <div className="h-1.5 w-1.5 rounded-full bg-outline-variant" />
          </div>
          
          <Button 
            fullWidth 
            size="lg" 
            onClick={() => router.push('/onboarding/notifications')}
            className="group"
          >
            Continue
            <span className="material-symbols-outlined ml-2 group-hover:translate-x-1 transition-transform">
              chevron_right
            </span>
          </Button>
        </div>
      </div>
    </main>
  );
}
