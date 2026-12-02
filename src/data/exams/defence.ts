export interface ExamBriefing {
  id: string;
  subject: string;
  title: string;
  summary: string;
  tags: string[];
  readTime: string;
}

export interface ExamConfig {
  slug: string;
  datasetKey: string;
  name: string;
  fullName: string;
  tagline: string;
  mockDurationMinutes: number;
  mockTotalMarks: number;
  negativeMarking: string;
  subjects: string[];
  briefings: ExamBriefing[];
}

export const DEFENCE_CONFIG: ExamConfig = {
  slug: "defence",
  datasetKey: "DEFENCE",
  name: "Defence",
  fullName: "CDS / NDA / AFCAT",
  tagline: "Indigenous missile systems, military exercises, mountain passes & defence polity",
  mockDurationMinutes: 120,
  mockTotalMarks: 100,
  negativeMarking: "-0.33 per wrong answer",
  subjects: ["Defence & Security", "Geography", "Polity", "Current Affairs"],
  briefings: [
    {
      id: "def-b1",
      subject: "Defence & Security",
      title: "Indigenous Naval Fleet & IGMDP Missile Systems",
      summary: "INS Vikrant, Kalvari-class submarines, Akash, Prithvi, and Agni variants for CDS & AFCAT.",
      tags: ["Indian Navy", "DRDO", "CDS"],
      readTime: "5 min",
    },
    {
      id: "def-b2",
      subject: "Geography",
      title: "Strategic Himalayan Passes & Border Infrastructure",
      summary: "Zoji La, Shipki La, Nathu La, and Bomdi La—connecting valleys and border routes.",
      tags: ["Himalayas", "Passes", "NDA"],
      readTime: "4 min",
    },
  ],
};