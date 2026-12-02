"use client";

import { TopAppBar } from "@/components/layout/TopAppBar";
import { BottomNavBar } from "@/components/layout/BottomNavBar";
import { Button } from "@/components/ui/Button";
import { cn } from "@/components/ui/Button";
import { useState } from "react";

const TABS = ["Bookmarked", "Daily Archive", "Monthly"];

const SAVED_ARTICLES = [
  {
    id: '1',
    category: 'Economy',
    title: 'Impact of Core Inflation on RBI Policy Formulation',
    summary: 'A deep dive into how core inflation metrics specifically guide the MPC decisions...',
    date: 'Dec 12, 2026',
    readTime: '6 min'
  },
  {
    id: '2',
    category: 'Environment',
    title: 'Global Stocktake Draft: Key Takeaways for Mains',
    summary: 'Understanding the first ever Global Stocktake document and its implications for developing nations...',
    date: 'Dec 10, 2026',
    readTime: '10 min'
  }
];

export default function BookmarksScreen() {
  const [activeTab, setActiveTab] = useState("Bookmarked");

  return (
    <div className="min-h-screen bg-surface pb-24 pt-16">
      <TopAppBar 
        rightAction={
          <Button size="sm" className="gap-2 rounded-full h-8 px-4 text-xs">
            <span className="material-symbols-outlined text-[16px]">picture_as_pdf</span>
            Generate PDF
          </Button>
        }
      />

      <main className="max-w-7xl mx-auto px-4 py-8">
        
        {/* Editorial Header */}
        <section className="mb-8 max-w-2xl mx-auto md:mx-0">
          <h1 className="font-headline font-black text-4xl tracking-tighter text-primary mb-2">Knowledge Archive</h1>
          <p className="text-on-surface-variant text-sm">Your personal library of saved insights, ready for revision.</p>
        </section>

        {/* Tab Navigation */}
        <section className="border-b border-outline-variant/20 mb-8 max-w-2xl mx-auto md:mx-0">
          <div className="flex gap-8">
            {TABS.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "pb-4 font-bold text-sm transition-colors relative",
                  activeTab === tab ? "text-primary" : "text-on-surface-variant hover:text-on-surface"
                )}
              >
                {tab}
                {activeTab === tab && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-t-full" />
                )}
              </button>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column - Main Feed (8 col) */}
          <div className="lg:col-span-8 space-y-6">
            {SAVED_ARTICLES.length > 0 ? (
              SAVED_ARTICLES.map(article => (
                <div key={article.id} className="bg-surface-container-lowest rounded-xl p-6 relative overflow-hidden shadow-sm border border-outline-variant/10">
                  {/* Amber Accent Bar */}
                  <div className="absolute left-0 top-6 w-1 h-12 bg-tertiary rounded-r-full" />
                  
                  <div className="pl-3">
                    <div className="flex justify-between items-start mb-3">
                      <span className="bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider">
                        {article.category}
                      </span>
                      <button className="text-primary hover:text-primary-container transition-colors">
                        <span className="material-symbols-outlined filled text-[24px]">archive</span>
                      </button>
                    </div>
                    
                    <h3 className="font-headline font-bold text-2xl text-primary leading-tight mb-2">
                      {article.title}
                    </h3>
                    <p className="text-sm text-on-surface-variant mb-4">
                      {article.summary}
                    </p>
                    
                    <div className="flex items-center gap-4 text-xs font-medium text-outline">
                      <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">calendar_today</span> {article.date}</span>
                      <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">schedule</span> {article.readTime}</span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <span className="material-symbols-outlined text-6xl text-outline-variant/50 mb-4 mix-blend-multiply">bookmark_added</span>
                <h3 className="font-headline font-bold text-xl text-on-surface mb-2">Nothing saved yet</h3>
                <p className="text-sm text-on-surface-variant max-w-sm mb-6">Articles you bookmark will appear here for easy access during revision.</p>
                <Button>Browse Today's Feed</Button>
              </div>
            )}
          </div>

          {/* Right Column - Desktop Sticky (4 col) */}
          <div className="hidden lg:block lg:col-span-4">
            <div className="sticky top-24 bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/10 shadow-sm">
              <h3 className="font-headline font-bold text-primary mb-4 text-lg">Last 30 Days</h3>
              
              {/* Heatmap placeholder */}
              <div className="grid grid-cols-7 gap-1.5 mb-6">
                {Array.from({ length: 35 }).map((_, i) => (
                  <div 
                    key={i} 
                    className={cn(
                      "aspect-square rounded-sm",
                      i === 34 ? "bg-on-tertiary-container ring-2 ring-tertiary-fixed-dim ring-offset-1" :
                      i % 7 === 0 ? "bg-primary" : 
                      i % 3 === 0 ? "bg-primary/40" : "bg-surface-variant"
                    )}
                  />
                ))}
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-4 border-b border-surface-container-high">
                  <span className="text-sm text-on-surface-variant">Articles Saved</span>
                  <span className="font-headline font-bold text-primary text-lg">24</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-surface-container-high">
                  <span className="text-sm text-on-surface-variant">Revision Time</span>
                  <span className="font-headline font-bold text-primary text-lg">4h 12m</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </main>

      <BottomNavBar />
    </div>
  );
}
