// "use client";

// import { TopAppBar } from "@/components/layout/TopAppBar";
// import { Button } from "@/components/ui/Button";
// import { cn } from "@/components/ui/Button";
// import { useState } from "react";
// import { useRouter } from "next/navigation";

// const OPTIONS = [
//   { id: 'A', text: 'It implies the central bank is prepared to expand the money supply to boost growth.' },
//   { id: 'B', text: 'It indicates a shift towards tightening monetary policy to control inflation.' },
//   { id: 'C', text: 'It refers to the process of replacing old currency notes with new ones.' },
//   { id: 'D', text: 'It is a mechanism to provide short-term loans to the government.' }
// ];

// export default function QuizScreen() {
//   const router = useRouter();
//   const [selectedOption, setSelectedOption] = useState<string | null>(null);
//   const [showContext, setShowContext] = useState(false);

//   const handleSelect = (id: string) => {
//     if (selectedOption) return; // Prevent changing after selection
//     setSelectedOption(id);
//     setTimeout(() => setShowContext(true), 600);
//   };

//   return (
//     <div className="min-h-screen bg-surface pb-24 pt-16">
//       <TopAppBar />

//       <main className="max-w-md mx-auto px-4 py-8">
        
//         {/* Progress Header */}
//         <div className="mb-10">
//           <div className="flex justify-between items-end mb-2">
//             <div>
//               <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">Current Session</p>
//               <h2 className="font-headline font-black text-primary text-lg">Economy & Governance</h2>
//             </div>
//             <span className="font-bold text-sm text-outline">7 of 10</span>
//           </div>
//           <div className="bg-surface-container h-2 rounded-full overflow-hidden">
//             <div className="bg-primary h-full transition-all duration-500 w-[70%]" />
//           </div>
//         </div>

//         {/* Question Text */}
//         <h1 className="font-headline font-bold text-2xl text-on-surface leading-tight tracking-tight mb-8">
//           Consider the following statements regarding the 'Withdrawal of Accommodation' stance. What does it primarily indicate?
//         </h1>

//         {/* Answer Options */}
//         <div className="space-y-4 mb-10">
//           {OPTIONS.map(opt => {
//             const isSelected = selectedOption === opt.id;
//             const isCorrect = opt.id === 'B';
//             const showResult = selectedOption !== null;
            
//             let stateClass = "bg-surface-container-lowest border border-outline-variant/30 hover:bg-surface-container-high";
//             let badgeClass = "bg-surface-container-highest text-on-surface-variant";
//             let icon = null;

//             if (showResult) {
//               if (isCorrect) {
//                 stateClass = "bg-emerald-50 border-2 border-emerald-500";
//                 badgeClass = "bg-emerald-500 text-white";
//                 icon = <span className="material-symbols-outlined filled text-emerald-500">check_circle</span>;
//               } else if (isSelected) {
//                 stateClass = "bg-error-container/40 border-2 border-error";
//                 badgeClass = "bg-error text-white";
//                 icon = <span className="material-symbols-outlined filled text-error">cancel</span>;
//               }
//             } else if (isSelected) {
//               stateClass = "bg-surface-container-lowest border-2 border-primary ring-4 ring-primary/5";
//               badgeClass = "bg-primary text-white";
//               icon = <span className="material-symbols-outlined filled text-primary">radio_button_checked</span>;
//             }

//             return (
//               <button
//                 key={opt.id}
//                 onClick={() => handleSelect(opt.id)}
//                 className={cn(
//                   "w-full text-left p-4 rounded-xl flex items-center gap-4 transition-all duration-300",
//                   stateClass
//                 )}
//                 disabled={selectedOption !== null}
//               >
//                 <div className={cn("w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0 transition-colors", badgeClass)}>
//                   {opt.id}
//                 </div>
//                 <span className="flex-1 text-sm font-medium text-on-surface">{opt.text}</span>
//                 {icon && <div className="shrink-0">{icon}</div>}
//               </button>
//             );
//           })}
//         </div>

//         {/* AI Context Card */}
//         {showContext && (
//           <div className="relative animate-in slide-in-from-bottom-4 fade-in duration-500">
//             <div className="absolute -top-3 left-6 z-10 bg-tertiary text-on-tertiary text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
//               <span className="material-symbols-outlined text-[14px] filled">auto_awesome</span>
//               AI CONTEXT
//             </div>
//             <div className="bg-surface-container-lowest rounded-2xl p-8 pt-10 border border-outline-variant/20 shadow-xl shadow-primary/5">
//               <p className="text-sm text-on-surface-variant leading-relaxed">
//                 <strong className="text-primary">Correct Answer (B) Context:</strong> An 'accommodative' stance means the central bank is willing to inject money into the financial system to spur growth. Conversely, 'withdrawal of accommodation' means reducing the money supply to control inflation, aligning with the tightening of monetary policy.
//               </p>
//             </div>
//           </div>
//         )}

//       </main>

//       {/* Navigation row */}
//       <div className="fixed bottom-0 left-0 right-0 p-4 bg-surface/90 backdrop-blur-md border-t border-outline-variant/10 flex gap-4 max-w-md mx-auto z-50">
//         <Button variant="outline" className="flex-1">Previous</Button>
//         <Button 
//           className="flex-1" 
//           onClick={() => router.push('/quiz/results')}
//           disabled={!selectedOption}
//         >
//           Next Question
//         </Button>
//       </div>
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import { TopAppBar } from "@/components/layout/TopAppBar";
import { Button, cn } from "@/components/ui/Button";
import { useAppStore } from "@/store/useAppStore";

interface MockQuestion {
  id: string;
  subject: string;
  topic: string;
  subtopic: string;
  question: string;
  options: { id: string; text: string }[];
  correctId: string;
  explanation: string;
}

interface SubtopicStat {
  subtopic: string;
  pyqCount: number;
}

interface TopicPrediction {
  topic: string;
  subject: string;
  tier: string;
  isEveryYear: boolean;
  yearsAsked: number[];
  consistencyPct: number;
  weightagePct: number;
  nextExamProbability: number;
  predictedQuestionPattern: string;
  importantSubtopics: SubtopicStat[];
}

interface LookalikePyq {
  id: string;
  year: number;
  topic: string;
  subtopic: string;
  pattern: string;
  similarityScore: number;
  question: string;
  options: string[];
  answer: string;
}

interface KnnRecommendation {
  missedQuestion: string;
  detectedPattern: string;
  lookalikePyqs: LookalikePyq[];
}

interface MockAnalysisResult {
  exam: string;
  accuracyPct: number;
  summary: {
    highWeightageTopics: TopicPrediction[];
    everyYearTopics: TopicPrediction[];
    lowWeightageTopics: TopicPrediction[];
  };
  allTopicPredictions: TopicPrediction[];
  knnLookalikeRecommendations: KnnRecommendation[];
}

const MOCK_QUESTIONS: MockQuestion[] = [
  {
    id: "q1",
    subject: "Economy",
    topic: "Monetary Policy & Banking",
    subtopic: "RBI Repo Rate & Inflation Targeting",
    question:
      "Consider the following statements regarding the 'Withdrawal of Accommodation' stance by the RBI. What does it primarily indicate?",
    options: [
      { id: "A", text: "It implies the central bank is prepared to expand the money supply to boost growth." },
      { id: "B", text: "It indicates a shift towards tightening monetary policy to control inflation." },
      { id: "C", text: "It refers to the process of replacing old currency notes with new ones." },
      { id: "D", text: "It is a mechanism to provide short-term loans to the government." },
    ],
    correctId: "B",
    explanation:
      "An 'accommodative' stance means injecting liquidity to spur growth, whereas 'withdrawal of accommodation' reduces excess liquidity to keep inflation within the target band.",
  },
  {
    id: "q2",
    subject: "Polity",
    topic: "Parliament & Executive",
    subtopic: "Money Bills & Speaker Powers",
    question:
      "With reference to a Money Bill under Article 110 of the Constitution of India, which of the following statements is correct?",
    options: [
      { id: "A", text: "It can be introduced in either Lok Sabha or Rajya Sabha." },
      { id: "B", text: "Rajya Sabha can amend or reject a Money Bill by a two-thirds majority." },
      { id: "C", text: "The decision of the Speaker of the Lok Sabha on whether a bill is a Money Bill is final." },
      { id: "D", text: "A joint sitting of both Houses can be summoned to resolve a deadlock over a Money Bill." },
    ],
    correctId: "C",
    explanation:
      "Under Article 110(3), if any question arises whether a Bill is a Money Bill or not, the decision of the Speaker of the Lok Sabha is final, and there is no provision for a joint sitting.",
  },
  {
    id: "q3",
    subject: "Environment",
    topic: "Biodiversity & Protected Areas",
    subtopic: "Wetlands & Ramsar Sites",
    question:
      "Consider the following pairs of Ramsar Wetlands and the States where they are located:\n1. Renuka Wetland — Himachal Pradesh\n2. Rudrasagar Lake — Tripura\n3. Hokera Wetland — Punjab\nHow many of the above pairs are correctly matched?",
    options: [
      { id: "A", text: "Only one pair" },
      { id: "B", text: "Only two pairs" },
      { id: "C", text: "All three pairs" },
      { id: "D", text: "None of the pairs" },
    ],
    correctId: "B",
    explanation:
      "Pairs 1 (Renuka Wetland in Himachal Pradesh) and 2 (Rudrasagar Lake in Tripura) are correctly matched. Hokera Wetland is located in Jammu & Kashmir, not Punjab.",
  },
  {
    id: "q4",
    subject: "History",
    topic: "Art & Culture",
    subtopic: "Ancient Coinage & Numismatics",
    question:
      "Which of the following dynasties was the first in Indian history to issue gold coins bearing the portraits and names of rulers?",
    options: [
      { id: "A", text: "Mauryas" },
      { id: "B", text: "Indo-Greeks" },
      { id: "C", text: "Satavahanas" },
      { id: "D", text: "Guptas" },
    ],
    correctId: "B",
    explanation:
      "The Indo-Greeks were the first rulers in India to issue coins that could be definitively attributed to kings, as well as the first to issue gold coins.",
  },
  {
    id: "q5",
    subject: "Science & Tech",
    topic: "Space & Emerging Tech",
    subtopic: "Lagrange Points & Solar Missions",
    question:
      "Why was the Sun-Earth L1 Lagrange point chosen for ISRO's Aditya-L1 solar observatory mission?",
    options: [
      { id: "A", text: "It allows continuous observation of the Sun without any occultation or eclipses." },
      { id: "B", text: "It has the lowest solar radiation levels in the inner solar system." },
      { id: "C", text: "It is located inside Earth's geostationary orbit." },
      { id: "D", text: "It requires zero thrusters for orbital station-keeping." },
    ],
    correctId: "A",
    explanation:
      "A satellite placed in a halo orbit around the L1 point has the major advantage of continuously viewing the Sun without any occultation or eclipses.",
  },
];

export default function QuizScreen() {
  const { selectedExams } = useAppStore();
  const activeExam = selectedExams[0]?.toUpperCase() || "UPSC";

  // Mock test state
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<MockAnalysisResult | null>(null);

  // Dashboard filter & interactive lookalike practice state
  const [activeTab, setActiveTab] = useState<"all" | "everyYear" | "high" | "low">("all");
  const [practiceAnswers, setPracticeAnswers] = useState<Record<string, string>>({});

  const currentQ = MOCK_QUESTIONS[currentIndex];
  const selectedOption = answers[currentQ.id] || null;
  const progressPct = Math.round(((currentIndex + 1) / MOCK_QUESTIONS.length) * 100);

  const handleSelectOption = (optionId: string) => {
    if (answers[currentQ.id]) return;
    setAnswers((prev) => ({ ...prev, [currentQ.id]: optionId }));
  };

  const handleSubmitAndAnalyze = async () => {
    setIsAnalyzing(true);
    setAnalysisError(null);

    let score = 0;
    const wrongQuestions: { question: string; topic: string; subtopic: string }[] = [];

    for (const q of MOCK_QUESTIONS) {
      if (answers[q.id] === q.correctId) {
        score++;
      } else {
        wrongQuestions.push({
          question: q.question,
          topic: q.topic,
          subtopic: q.subtopic,
        });
      }
    }

    try {
      const res = await fetch("/api/mock/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          exam: activeExam,
          score,
          totalQuestions: MOCK_QUESTIONS.length,
          wrongQuestions,
        }),
      });

      if (!res.ok) {
        throw new Error("Could not reach the Python ML service on port 8000.");
      }

      const data: MockAnalysisResult = await res.json();
      setAnalysis(data);
    } catch (err) {
      setAnalysisError(
        err instanceof Error
          ? err.message
          : "Failed to analyze mock test. Ensure uvicorn is running on port 8000."
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleRetakeMock = () => {
    setAnswers({});
    setCurrentIndex(0);
    setAnalysis(null);
    setAnalysisError(null);
    setPracticeAnswers({});
  };

  // =========================================================
  // VIEW 2: POST-MOCK PYQ TREND & KNN LOOKALIKE DASHBOARD
  // =========================================================
  if (analysis) {
    const displayedTopics =
      activeTab === "everyYear"
        ? analysis.summary.everyYearTopics
        : activeTab === "high"
        ? analysis.summary.highWeightageTopics
        : activeTab === "low"
        ? analysis.summary.lowWeightageTopics
        : analysis.allTopicPredictions;

    const correctCount = MOCK_QUESTIONS.filter(
      (q) => answers[q.id] === q.correctId
    ).length;

    return (
      <div className="min-h-screen bg-surface pb-28 pt-16">
        <TopAppBar title="AI PYQ Trend Analysis" />

        <main className="max-w-2xl mx-auto px-4 py-8 space-y-8">
          {/* Score & ML Summary Banner */}
          <section className="bg-surface-container-lowest rounded-3xl p-6 border border-outline-variant/15 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full">
                  {analysis.exam} • RandomForest + SVC + KNN
                </span>
                <h1 className="font-headline font-black text-2xl text-on-surface mt-2">
                  Mock Performance & Exam Trend
                </h1>
              </div>
              <div className="text-right">
                <p className="font-headline font-black text-3xl text-primary">
                  {correctCount}/{MOCK_QUESTIONS.length}
                </p>
                <p className="text-xs text-on-surface-variant font-semibold">
                  {analysis.accuracyPct}% Accuracy
                </p>
              </div>
            </div>

            {/* 4 Key Insight Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-surface-container-low rounded-2xl p-3.5">
                <p className="text-[10px] uppercase font-bold text-on-surface-variant">
                  Every-Year Topics
                </p>
                <p className="font-headline font-black text-xl text-primary mt-1">
                  {analysis.summary.everyYearTopics.length}
                </p>
              </div>
              <div className="bg-surface-container-low rounded-2xl p-3.5">
                <p className="text-[10px] uppercase font-bold text-on-surface-variant">
                  High Weightage
                </p>
                <p className="font-headline font-black text-xl text-emerald-600 mt-1">
                  {analysis.summary.highWeightageTopics.length}
                </p>
              </div>
              <div className="bg-surface-container-low rounded-2xl p-3.5">
                <p className="text-[10px] uppercase font-bold text-on-surface-variant">
                  Low Weightage
                </p>
                <p className="font-headline font-black text-xl text-amber-600 mt-1">
                  {analysis.summary.lowWeightageTopics.length}
                </p>
              </div>
              <div className="bg-surface-container-low rounded-2xl p-3.5">
                <p className="text-[10px] uppercase font-bold text-on-surface-variant">
                  KNN Lookalikes
                </p>
                <p className="font-headline font-black text-xl text-tertiary mt-1">
                  {analysis.knnLookalikeRecommendations.reduce(
                    (acc, r) => acc + r.lookalikePyqs.length,
                    0
                  )}
                </p>
              </div>
            </div>
          </section>

          {/* Filter Tabs for Topic Predictions */}
          <section className="space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h2 className="font-headline font-bold text-lg text-on-surface">
                PYQ Weightage & Next-Exam Probability
              </h2>
              <div className="flex gap-1.5 bg-surface-container-low p-1 rounded-xl">
                {[
                  { id: "all", label: "All Topics" },
                  { id: "everyYear", label: "Every Year" },
                  { id: "high", label: "High Weightage" },
                  { id: "low", label: "Low Weightage" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id as typeof activeTab)}
                    className={cn(
                      "px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer",
                      activeTab === tab.id
                        ? "bg-primary text-on-primary shadow-sm"
                        : "text-on-surface-variant hover:text-on-surface"
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {displayedTopics.length === 0 ? (
              <div className="bg-surface-container-lowest rounded-2xl p-6 text-center text-sm text-on-surface-variant border border-outline-variant/15">
                No topics fell into this category for the current dataset.
              </div>
            ) : (
              <div className="space-y-4">
                {displayedTopics.map((item) => (
                  <div
                    key={item.topic}
                    className="bg-surface-container-lowest rounded-2xl p-5 border border-outline-variant/15 shadow-sm space-y-4"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <span className="text-[11px] font-bold text-primary uppercase tracking-wider">
                            {item.subject}
                          </span>
                          <span
                            className={cn(
                              "text-[10px] font-bold px-2.5 py-0.5 rounded-full",
                              item.tier === "High Weightage"
                                ? "bg-emerald-100 text-emerald-800"
                                : item.tier === "Low Weightage"
                                ? "bg-amber-100 text-amber-800"
                                : "bg-blue-100 text-blue-800"
                            )}
                          >
                            {item.tier} ({item.weightagePct}%)
                          </span>
                          {item.isEveryYear && (
                            <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800">
                              Evergreen • Every Year ({item.consistencyPct}%)
                            </span>
                          )}
                        </div>
                        <h3 className="font-headline font-bold text-base text-on-surface">
                          {item.topic}
                        </h3>
                      </div>

                      {/* RandomForest Next-Exam Probability */}
                      <div className="text-right shrink-0">
                        <span className="font-headline font-black text-xl text-primary">
                          {item.nextExamProbability}%
                        </span>
                        <p className="text-[10px] uppercase font-bold text-on-surface-variant">
                          Next Exam Chance
                        </p>
                      </div>
                    </div>

                    {/* SVC Predicted Question Format */}
                    <div className="flex flex-wrap items-center justify-between gap-2 bg-surface-container-low rounded-xl px-3.5 py-2.5 text-xs">
                      <span className="text-on-surface-variant">
                        <strong className="text-on-surface">SVC Predicted Pattern:</strong>{" "}
                        {item.predictedQuestionPattern}
                      </span>
                      <span className="text-on-surface-variant">
                        Asked in: <strong>{item.yearsAsked.join(", ")}</strong>
                      </span>
                    </div>

                    {/* Important Sub-Topics */}
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant mb-2">
                        High-Yield Sub-Topics
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {item.importantSubtopics.map((st) => (
                          <span
                            key={st.subtopic}
                            className="text-xs bg-surface-container-lowest border border-outline-variant/25 px-3 py-1 rounded-full text-on-surface font-medium"
                          >
                            {st.subtopic}{" "}
                            <span className="text-primary font-bold">
                              ({st.pyqCount} PYQs)
                            </span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* KNN Lookalike Practice Questions for Missed Answers */}
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">
                psychology
              </span>
              <h2 className="font-headline font-bold text-lg text-on-surface">
                KNN Lookalike Practice (Based on Your Weak Areas)
              </h2>
            </div>

            {analysis.knnLookalikeRecommendations.length === 0 ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-sm text-emerald-900">
                Clean sweep! You answered every mock question correctly. Try another mock test to explore more PYQ patterns.
              </div>
            ) : (
              analysis.knnLookalikeRecommendations.map((rec, idx) => (
                <div
                  key={idx}
                  className="bg-surface-container-lowest rounded-2xl p-5 border border-outline-variant/15 shadow-sm space-y-4"
                >
                  <div className="border-b border-surface-container-low pb-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-error">
                      Missed Mock Question • Pattern: {rec.detectedPattern}
                    </span>
                    <p className="text-sm font-medium text-on-surface mt-1">
                      {rec.missedQuestion}
                    </p>
                  </div>

                  <div className="space-y-4">
                    {rec.lookalikePyqs.map((pyq) => {
                      const chosen = practiceAnswers[pyq.id];
                      return (
                        <div
                          key={pyq.id}
                          className="bg-surface-container-low rounded-xl p-4 space-y-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                            <span className="font-bold text-primary">
                              {pyq.year} PYQ • {pyq.subtopic}
                            </span>
                            <span className="bg-primary/10 text-primary font-bold px-2.5 py-0.5 rounded-full">
                              {pyq.similarityScore}% KNN Match • {pyq.pattern}
                            </span>
                          </div>

                          <p className="text-sm font-semibold text-on-surface leading-relaxed">
                            {pyq.question}
                          </p>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {pyq.options.map((optText) => {
                              const isPicked = chosen === optText;
                              const isRight = optText === pyq.answer;
                              return (
                                <button
                                  key={optText}
                                  type="button"
                                  disabled={Boolean(chosen)}
                                  onClick={() =>
                                    setPracticeAnswers((prev) => ({
                                      ...prev,
                                      [pyq.id]: optText,
                                    }))
                                  }
                                  className={cn(
                                    "text-left text-xs p-3 rounded-xl border transition-all cursor-pointer",
                                    chosen
                                      ? isRight
                                        ? "bg-emerald-100 border-emerald-500 text-emerald-950 font-bold"
                                        : isPicked
                                        ? "bg-error-container/50 border-error text-on-surface"
                                        : "bg-surface-container-lowest border-outline-variant/20 opacity-65"
                                      : "bg-surface-container-lowest border-outline-variant/25 hover:border-primary"
                                  )}
                                >
                                  {optText}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </section>

          <Button
            type="button"
            fullWidth
            size="lg"
            onClick={handleRetakeMock}
            className="cursor-pointer"
          >
            Retake Mock Test
          </Button>
        </main>
      </div>
    );
  }

  // =========================================================
  // VIEW 1: ACTIVE MOCK TEST SCREEN
  // =========================================================
  const allAnswered = Object.keys(answers).length === MOCK_QUESTIONS.length;
  const isLastQuestion = currentIndex === MOCK_QUESTIONS.length - 1;

  return (
    <div className="min-h-screen bg-surface pb-28 pt-16">
      <TopAppBar title={`${activeExam} Mock Test`} />

      <main className="max-w-md mx-auto px-4 py-8">
        {/* Progress Header */}
        <div className="mb-8">
          <div className="flex justify-between items-end mb-2">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">
                {currentQ.subject} • {currentQ.topic}
              </p>
              <h2 className="font-headline font-black text-primary text-lg">
                {currentQ.subtopic}
              </h2>
            </div>
            <span className="font-bold text-sm text-outline">
              {currentIndex + 1} of {MOCK_QUESTIONS.length}
            </span>
          </div>
          <div className="bg-surface-container h-2 rounded-full overflow-hidden">
            <div
              className="bg-primary h-full transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Question Text */}
        <h1 className="font-headline font-bold text-xl text-on-surface leading-snug tracking-tight mb-8 whitespace-pre-line">
          {currentQ.question}
        </h1>

        {/* Answer Options */}
        <div className="space-y-4 mb-8">
          {currentQ.options.map((opt) => {
            const isSelected = selectedOption === opt.id;
            const isCorrect = opt.id === currentQ.correctId;
            const showResult = selectedOption !== null;

            let stateClass =
              "bg-surface-container-lowest border border-outline-variant/30 hover:bg-surface-container-high";
            let badgeClass =
              "bg-surface-container-highest text-on-surface-variant";
            let icon = null;

            if (showResult) {
              if (isCorrect) {
                stateClass = "bg-emerald-50 border-2 border-emerald-500";
                badgeClass = "bg-emerald-500 text-white";
                icon = (
                  <span className="material-symbols-outlined filled text-emerald-500">
                    check_circle
                  </span>
                );
              } else if (isSelected) {
                stateClass = "bg-error-container/40 border-2 border-error";
                badgeClass = "bg-error text-white";
                icon = (
                  <span className="material-symbols-outlined filled text-error">
                    cancel
                  </span>
                );
              }
            }

            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleSelectOption(opt.id)}
                className={cn(
                  "w-full text-left p-4 rounded-xl flex items-center gap-4 transition-all duration-300 cursor-pointer",
                  stateClass
                )}
                disabled={selectedOption !== null}
              >
                <div
                  className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0 transition-colors",
                    badgeClass
                  )}
                >
                  {opt.id}
                </div>
                <span className="flex-1 text-sm font-medium text-on-surface">
                  {opt.text}
                </span>
                {icon && <div className="shrink-0">{icon}</div>}
              </button>
            );
          })}
        </div>

        {/* AI Context Card */}
        {selectedOption && (
          <div className="relative animate-in slide-in-from-bottom-4 fade-in duration-500 mb-6">
            <div className="absolute -top-3 left-6 z-10 bg-tertiary text-on-tertiary text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
              <span className="material-symbols-outlined text-[14px] filled">
                auto_awesome
              </span>
              AI CONTEXT
            </div>
            <div className="bg-surface-container-lowest rounded-2xl p-6 pt-8 border border-outline-variant/20 shadow-xl shadow-primary/5">
              <p className="text-sm text-on-surface-variant leading-relaxed">
                <strong className="text-primary">
                  Correct Answer ({currentQ.correctId}) Context:
                </strong>{" "}
                {currentQ.explanation}
              </p>
            </div>
          </div>
        )}

        {/* ML Connection Error Alert */}
        {analysisError && (
          <div className="bg-error-container/40 border border-error text-error text-xs rounded-xl p-4 mb-4">
            {analysisError}
          </div>
        )}
      </main>

      {/* Navigation Row */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-surface/90 backdrop-blur-md border-t border-outline-variant/10 flex gap-4 max-w-md mx-auto z-50">
        <Button
          type="button"
          variant="outline"
          className="flex-1 cursor-pointer"
          disabled={currentIndex === 0 || isAnalyzing}
          onClick={() => setCurrentIndex((prev) => Math.max(prev - 1, 0))}
        >
          Previous
        </Button>

        {!isLastQuestion ? (
          <Button
            type="button"
            className="flex-1 cursor-pointer"
            disabled={!selectedOption}
            onClick={() =>
              setCurrentIndex((prev) =>
                Math.min(prev + 1, MOCK_QUESTIONS.length - 1)
              )
            }
          >
            Next Question
          </Button>
        ) : (
          <Button
            type="button"
            className="flex-1 cursor-pointer"
            disabled={!allAnswered || isAnalyzing}
            onClick={handleSubmitAndAnalyze}
          >
            {isAnalyzing ? "Analyzing PYQs..." : "Analyze PYQ Trends"}
          </Button>
        )}
      </div>
    </div>
  );
}