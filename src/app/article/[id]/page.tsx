"use client";

import { TopAppBar } from "@/components/layout/TopAppBar";
import { BottomNavBar } from "@/components/layout/BottomNavBar";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function ArticleDetailScreen({ params }: { params: { id: string } }) {
  const router = useRouter();

  const handleBack = () => {
    router.back();
  };

  return (
    <div className="min-h-screen bg-background pb-24 pt-16">
      <TopAppBar 
        showBack 
        onBack={handleBack}
        title="The Hindu" 
        rightAction={
          <div className="flex gap-4 text-primary">
            <button><span className="material-symbols-outlined">share</span></button>
            <button><span className="material-symbols-outlined">bookmark</span></button>
          </div>
        }
      />

      <main className="max-w-2xl mx-auto px-4 py-8">
        {/* Headline */}
        <h1 className="font-headline font-black text-3xl text-primary tracking-tight leading-tight mb-4">
          RBI Monetary Policy: Repo Rate Unchanged at 6.5% for Fifth Consecutive Time
        </h1>

        {/* Metadata row */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <span className="bg-primary-fixed text-on-primary-fixed text-xs font-semibold px-3 py-1 rounded-full">
            UPSC • Economy
          </span>
          <div className="bg-on-tertiary-container/10 text-on-tertiary-fixed-variant border border-on-tertiary-container/20 text-[10px] font-bold px-2 py-1 rounded flex items-center gap-1">
            <span className="material-symbols-outlined text-[14px] filled">star</span>
            RELEVANCE: HIGH
          </div>
          <span className="text-xs text-on-surface-variant font-medium">Nov 14, 2026</span>
        </div>

        {/* Hero image placeholder */}
        <div className="w-full h-64 rounded-xl bg-surface-container-high overflow-hidden mb-8 relative border border-outline-variant/10">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary-fixed to-surface-container-low opacity-50" />
          <div className="absolute inset-0 flex items-center justify-center">
             <span className="material-symbols-outlined text-6xl text-primary/30">account_balance</span>
          </div>
        </div>

        {/* AI Summary Section */}
        <div className="bg-surface-container-highest/80 backdrop-blur-md rounded-xl p-6 mb-10 shadow-sm border border-outline-variant/15">
          <div className="flex items-center gap-2 mb-4">
            <span className="material-symbols-outlined filled text-tertiary">auto_awesome</span>
            <h2 className="font-headline font-bold uppercase tracking-wide text-primary text-sm">
              AI Summary
            </h2>
          </div>
          <ul className="space-y-3">
            {[
              "RBI kept repo rate steady at 6.5%, maintaining focus on withdrawal of accommodation.",
              "FY24 real GDP growth forecast raised to 7% from 6.5% previously.",
              "Inflation projected at 5.4% for FY24, remaining above the 4% target.",
              "Foreign exchange reserves remain strong at $604 billion."
            ].map((point, i) => (
              <li key={i} className="flex gap-3 items-start">
                <div className="w-1.5 h-1.5 bg-tertiary-fixed-dim rounded-full mt-2 shrink-0" />
                <span className="text-on-surface text-sm leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Exam Vocabulary Section */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            <span className="material-symbols-outlined text-primary">menu_book</span>
            <h2 className="font-headline font-bold text-xl text-primary">Exam Vocabulary</h2>
          </div>
          <div className="grid gap-3">
            {[
              { term: "Repo Rate", def: "The rate at which the central bank of a country lends money to commercial banks in the event of any shortfall of funds." },
              { term: "Withdrawal of Accommodation", def: "A monetary policy stance where the central bank reduces the money supply in the system to control inflation." }
            ].map((vocab, i) => (
              <div key={i} className="bg-surface-container-lowest border border-outline-variant/15 p-4 rounded-xl">
                <h3 className="font-headline font-bold text-primary text-base mb-1">{vocab.term}</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">{vocab.def}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Article Body */}
        <div className="font-body text-base text-on-surface leading-relaxed space-y-5 mb-12">
          <p>
            The Monetary Policy Committee (MPC) of the Reserve Bank of India (RBI) on Friday unanimously decided to keep the policy repo rate unchanged at 6.5 per cent. This is the fifth consecutive time the committee has maintained the status quo.
          </p>
          <p>
            RBI Governor Shaktikanta Das announced that the MPC also decided by a majority of 5 out of 6 members to remain focused on the withdrawal of accommodation to ensure that inflation progressively aligns with the target, while supporting growth.
          </p>
          <p>
            "The global economy shows signs of slowing down, but India remains a bright spot. We have revised our growth projection upwards," Das stated during the press conference.
          </p>
        </div>

        {/* Practice Questions */}
        <div className="mb-12">
          <h2 className="font-headline font-bold text-xl text-primary mb-4">Practice Questions</h2>
          <div className="bg-surface-container-lowest border border-outline-variant/15 p-5 rounded-xl mb-4">
            <p className="font-bold text-on-surface mb-3 text-sm">Q1. Consider the following statements regarding the 'Withdrawal of Accommodation' stance:</p>
            <ol className="list-decimal pl-4 text-sm text-on-surface-variant space-y-2 mb-4">
              <li>It implies the central bank is prepared to expand the money supply to boost growth.</li>
              <li>It indicates a shift towards tightening monetary policy to control inflation.</li>
            </ol>
            <button className="text-primary font-bold text-sm bg-primary-fixed/30 px-4 py-2 rounded-lg hover:bg-primary-fixed/50 transition-colors">
              View AI Explanation
            </button>
          </div>
        </div>
      </main>

      <BottomNavBar />
    </div>
  );
}
