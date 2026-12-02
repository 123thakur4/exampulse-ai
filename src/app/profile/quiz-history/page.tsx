"use client";

import { TopAppBar } from "@/components/layout/TopAppBar";
import { BottomNavBar } from "@/components/layout/BottomNavBar";
import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";

export default function QuizHistoryScreen() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-surface pb-24 pt-16">
      <TopAppBar showBack onBack={() => router.back()} title="Quiz History" />

      <main className="max-w-md mx-auto px-4 py-16 flex flex-col items-center justify-center text-center h-[calc(100vh-140px)]">
        {/* Empty State Illustration */}
        <div className="relative w-48 h-48 mb-8 flex items-center justify-center">
          <div className="absolute inset-0 bg-primary-fixed/30 rounded-full blur-3xl" />
          <span className="material-symbols-outlined text-8xl text-primary/40 relative z-10 mix-blend-multiply dark:mix-blend-screen">
            history_edu
          </span>
        </div>

        <h1 className="font-headline font-black text-2xl text-on-surface mb-3">
          No quiz history yet
        </h1>
        <p className="text-on-surface-variant text-sm max-w-xs mb-8 leading-relaxed">
          You haven't completed any quizzes. Start testing your knowledge to track your performance and AI-driven insights.
        </p>

        <Button 
          size="lg" 
          onClick={() => router.push('/quiz')}
          className="shadow-xl shadow-primary/10"
        >
          Take Your First Quiz
        </Button>
      </main>

      <BottomNavBar />
    </div>
  );
}
