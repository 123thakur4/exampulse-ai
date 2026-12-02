"use client";

import { TopAppBar } from "@/components/layout/TopAppBar";
import { BottomNavBar } from "@/components/layout/BottomNavBar";
import { useState } from "react";
import { cn } from "@/components/ui/Button";

const RECENT_SEARCHES = ["Article 370 Verdict", "Green Hydrogen Mission", "G20 Summit Outcomes"];
const TRENDING_TOPICS = ["Polity", "Economy", "Environment", "Science & Tech", "International Relations", "Internal Security"];
const FILTER_CHIPS = ["UPSC Prelims", "Mains GS II", "SSC CGL"];

const SEARCH_RESULTS = [
  {
    id: '1',
    examTag: 'Polity',
    title: 'Supreme Court Upholds Abrogation of Article 370',
    summary: 'A constitution bench unanimously validated the Union government\'s 2019 decision to revoke the special status of Jammu and Kashmir.',
    source: 'The Hindu',
    date: 'Dec 11, 2026',
    readTime: '8 min'
  },
  {
    id: '2',
    examTag: 'Environment',
    title: 'National Green Hydrogen Mission Approves New Guidelines',
    summary: 'MNRE released guidelines for undertaking testing facilities and infrastructure under the National Green Hydrogen Mission.',
    source: 'PIB',
    date: 'Dec 09, 2026',
    readTime: '5 min'
  }
];

export default function SearchScreen() {
  const [query, setQuery] = useState("");
  const [activeTopic, setActiveTopic] = useState("Polity");

  return (
    <div className="min-h-screen bg-background pb-24 pt-16">
      <TopAppBar />

      <main className="max-w-md mx-auto md:max-w-2xl px-4 py-4">
        {/* Search Input */}
        <div className="relative mt-4 mb-8">
          <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-outline">
            search
          </span>
          <input 
            type="text" 
            placeholder="Search current affairs, syllabus topics..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full h-14 pl-14 pr-12 rounded-full bg-surface-container-lowest ring-1 ring-outline-variant/15 outline-none focus:ring-2 focus:ring-primary text-on-surface placeholder:text-outline-variant shadow-sm transition-all text-sm"
          />
          {query && (
            <button 
              onClick={() => setQuery("")}
              className="absolute right-5 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          )}
        </div>

        {!query ? (
          <>
            {/* Recent Searches */}
            <section className="mb-8">
              <div className="flex justify-between items-baseline mb-4">
                <h2 className="font-headline font-bold text-primary text-lg">Recent searches</h2>
                <button className="text-primary font-semibold text-sm">Clear all</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {RECENT_SEARCHES.map(term => (
                  <button key={term} className="flex items-center gap-2 bg-surface-container-low rounded-full px-4 py-2 hover:bg-surface-container transition-colors">
                    <span className="material-symbols-outlined text-[16px] text-outline">history</span>
                    <span className="text-sm text-on-surface-variant font-medium">{term}</span>
                  </button>
                ))}
              </div>
            </section>

            {/* Trending Topics */}
            <section className="mb-8">
              <h2 className="font-headline font-bold text-primary text-lg mb-4">Trending Topics</h2>
              <div className="flex overflow-x-auto no-scrollbar gap-2 -mx-4 px-4 pb-2">
                {TRENDING_TOPICS.map(topic => (
                  <button 
                    key={topic}
                    onClick={() => setActiveTopic(topic)}
                    className={cn(
                      "px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                      activeTopic === topic 
                        ? "bg-primary-container text-on-primary-container"
                        : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container"
                    )}
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </section>
            
            {/* Empty illustration */}
            <div className="flex flex-col items-center justify-center mt-12 opacity-50">
               <span className="material-symbols-outlined text-6xl text-outline-variant mb-4">travel_explore</span>
               <p className="text-on-surface-variant font-medium text-sm">Discover what you need to study today.</p>
            </div>
          </>
        ) : (
          <>
            {/* Search Filters */}
            <div className="flex items-center gap-2 mb-6 overflow-x-auto no-scrollbar -mx-4 px-4">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-surface-container shrink-0">
                <span className="material-symbols-outlined text-[18px] text-on-surface-variant">filter_list</span>
              </div>
              {FILTER_CHIPS.map(chip => (
                <button key={chip} className="bg-surface-container-lowest border border-outline-variant/20 px-3 py-1.5 rounded-full text-xs font-semibold text-on-surface-variant whitespace-nowrap">
                  {chip}
                </button>
              ))}
            </div>

            {/* Search Results */}
            <div className="space-y-6">
              {SEARCH_RESULTS.map(result => (
                <div key={result.id} className="flex gap-4 group cursor-pointer">
                  {/* Amber Accent Bar */}
                  <div className="w-1 bg-tertiary-fixed-dim rounded-r-full shrink-0 h-12 mt-1" />
                  
                  <div className="flex-1">
                    <span className="bg-surface-container-high text-on-surface-variant text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider mb-2 inline-block">
                      {result.examTag}
                    </span>
                    <h3 className="font-headline font-bold text-on-surface text-lg leading-tight mb-1 group-hover:text-primary transition-colors">
                      {result.title}
                    </h3>
                    <p className="text-sm text-on-surface-variant line-clamp-2 mb-2">
                      {result.summary}
                    </p>
                    <div className="flex items-center gap-3 text-xs text-outline font-medium">
                      <span>{result.source}</span>
                      <span>•</span>
                      <span>{result.date}</span>
                      <span>•</span>
                      <span>{result.readTime}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>

      <BottomNavBar />
    </div>
  );
}
