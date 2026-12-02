"use client";

import { TopAppBar } from "@/components/layout/TopAppBar";
import { BottomNavBar } from "@/components/layout/BottomNavBar";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/components/ui/Button";

const TABS = ['All', 'UPSC', 'SSC', 'Banking', 'Defence', 'State PCS'];

const ARTICLES = [
  {
    id: '1',
    examTopic: 'UPSC • Economy',
    matchPercentage: 98,
    title: 'RBI Monetary Policy: Repo Rate Unchanged at 6.5%',
    summary: 'The Reserve Bank of India opted to keep the benchmark interest rate unchanged for the fifth consecutive time, focusing on withdrawal of accommodation to ensure inflation aligns with the target.',
    tags: ['Repo Rate', 'Inflation', 'MPC'],
    readTime: '4 min',
    isPremium: false,
    bookmarked: false,
    read: false
  },
  {
    id: '2',
    examTopic: 'General • Environment',
    matchPercentage: 92,
    title: 'COP28 Concludes with Historic Fossil Fuel Transition Agreement',
    summary: 'For the first time in three decades of UN climate summits, nations agreed to transition away from fossil fuels in energy systems in a just, orderly and equitable manner.',
    tags: ['COP28', 'Climate Change', 'UNFCCC'],
    readTime: '6 min',
    isPremium: true,
    bookmarked: true,
    read: false
  },
  {
    id: '3',
    examTopic: 'SSC • Polity',
    matchPercentage: 85,
    title: 'New Criminal Laws Passed in Parliament Replacing IPC, CRPC',
    summary: 'Three bills aimed at replacing the Indian Penal Code, Code of Criminal Procedure, and the Indian Evidence Act were passed by voice vote.',
    tags: ['BNS', 'Legislature', 'Bills'],
    readTime: 'Read 2 hours ago',
    isPremium: false,
    bookmarked: false,
    read: true
  }
];

export default function HomeScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('All');

  return (
    <div className="min-h-screen bg-background pb-24 pt-16">
      <TopAppBar />

      <main className="max-w-md mx-auto md:max-w-2xl px-4 py-6 space-y-8">
        
        {/* Greeting Section */}
        <section className="relative">
          <div className="absolute top-0 right-0 bg-tertiary-fixed px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
            <span className="material-symbols-outlined text-tertiary-container text-[16px] filled">local_fire_department</span>
            <span className="font-bold text-xs text-on-tertiary-container">Day 14</span>
          </div>
          <h1 className="font-headline font-black text-2xl text-primary tracking-tight">Good morning, Vikram.</h1>
          <p className="text-on-surface-variant font-body mt-1">Here is your UPSC briefing for today.</p>
          <div className="mt-4 text-sm font-semibold text-outline uppercase tracking-wider">
            Nov 14, 2026
          </div>
        </section>

        {/* Horizontal Filter Tabs */}
        <section className="-mx-4 px-4 overflow-x-auto no-scrollbar pb-2">
          <div className="flex gap-2">
            {TABS.map(tab => (
              <button
                key={tab}
                onClick={() => {
                  if (tab === 'Defence') {
                    router.push('/exams/defence');
                  } else {
                    setActiveTab(tab);
                  }
                }}
                className={cn(
                  "px-6 py-2 rounded-full font-bold text-sm whitespace-nowrap transition-colors cursor-pointer",
                  activeTab === tab 
                    ? "bg-primary text-on-primary shadow-sm"
                    : "bg-surface-container-low text-on-surface-variant border border-outline-variant/15"
                )}
              >
                {tab}
              </button>
            ))}
          </div>
        </section>

        {/* 5-Minute Briefing Card */}
        <section className="bg-surface-container-lowest border-l-4 border-[#E8A020] rounded-xl p-5 shadow-[0px_12px_32px_rgba(0,28,59,0.04)] relative overflow-hidden">
          <div className="flex justify-between items-center z-10 relative">
            <div>
              <h2 className="font-headline font-bold text-primary text-lg">Today&apos;s 5-Minute Briefing</h2>
              <p className="text-sm text-on-surface-variant mt-1">4 stories remaining</p>
            </div>
            <button className="bg-primary rounded-full w-12 h-12 flex items-center justify-center text-white shadow-md hover:bg-primary-container transition-colors">
              <span className="material-symbols-outlined filled text-[28px]">play_arrow</span>
            </button>
          </div>
          <div className="mt-5 bg-surface-container-high h-1.5 rounded-full overflow-hidden z-10 relative">
            <div className="bg-primary h-full rounded-full" style={{ width: '33%' }} />
          </div>
          <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-primary-fixed/20 rounded-full blur-2xl z-0" />
        </section>

        {/* News Article Feed */}
        <section className="space-y-6">
          {ARTICLES.map(article => (
            <Link href={`/article/${article.id}`} key={article.id} className="block group">
              <article className={cn(
                "bg-surface-container-lowest rounded-xl p-6 relative overflow-hidden transition-all duration-300",
                article.read ? "bg-surface-container-low/50 opacity-80" : "shadow-[0px_12px_32px_rgba(0,28,59,0.08)]",
                article.bookmarked && "border-l-4 border-primary pl-5"
              )}>
                {/* Premium Overlay */}
                {article.isPremium && (
                  <div className="absolute inset-0 bg-white/60 backdrop-blur-[4px] z-20 flex flex-col items-center justify-center rounded-xl">
                    <span className="material-symbols-outlined text-4xl text-tertiary mb-2">lock</span>
                    <span className="bg-tertiary-fixed text-on-tertiary-fixed text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
                      Pro Content
                    </span>
                    <span className="text-primary font-bold text-sm underline decoration-primary/30 underline-offset-4">
                      Upgrade to Unlock Analysis
                    </span>
                  </div>
                )}

                <div className={cn(article.isPremium && "blur-sm")}>
                  <div className="flex justify-between items-center mb-4">
                    <span className="bg-secondary-container text-on-secondary-container text-xs font-semibold px-3 py-1 rounded-full">
                      {article.examTopic}
                    </span>
                    <span className="font-bold text-primary text-sm">
                      {article.matchPercentage}% Match
                    </span>
                  </div>

                  <h3 className={cn(
                    "font-headline font-black text-xl mb-3 leading-tight",
                    article.read ? "text-on-surface-variant/70" : "text-primary"
                  )}>
                    {article.title}
                  </h3>

                  <p className="text-on-surface-variant text-sm line-clamp-3 mb-4 leading-relaxed">
                    {article.summary}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {article.tags.map(tag => (
                      <span key={tag} className="bg-surface-container-low border border-outline-variant/10 text-on-surface-variant text-xs px-2.5 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="border-t border-surface-container-low pt-4 flex justify-between items-center">
                    <span className={cn(
                      "text-xs font-medium",
                      article.read ? "italic text-outline" : "text-on-surface-variant"
                    )}>
                      {article.readTime}
                    </span>
                    <div className="flex gap-4 text-outline">
                      <button className="hover:text-primary transition-colors">
                        <span className="material-symbols-outlined text-[20px]">share</span>
                      </button>
                      <button className={cn("hover:text-primary transition-colors", article.bookmarked && "text-primary")}>
                        <span className={cn("material-symbols-outlined text-[20px]", article.bookmarked && "filled")}>
                          bookmark
                        </span>
                      </button>
                    </div>
                  </div>
                  
                  {article.bookmarked && (
                     <div className="mt-3 text-xs text-primary font-semibold flex items-center gap-1">
                       <span className="material-symbols-outlined text-[14px]">save</span> Saved for Essay
                     </div>
                  )}
                </div>
              </article>
            </Link>
          ))}
        </section>

      </main>

      <BottomNavBar />
    </div>
  );
}