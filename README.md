# ExamPulse AI

An AI-powered current affairs and exam preparation platform that filters news, extracts text from PDFs, and delivers personalized daily briefings for competitive exam aspirants.

### Quick Links
- **Live Web App (Frontend):** [https://exampulse-live.vercel.app](https://exampulse-live.vercel.app)
- **Live ML Backend API:** [https://exampulse-ai-zuy7.onrender.com](https://exampulse-ai-zuy7.onrender.com)
- **Backend Interactive API Docs (Swagger):** [https://exampulse-ai-zuy7.onrender.com/docs](https://exampulse-ai-zuy7.onrender.com/docs)
- **GitHub Repository:** [https://github.com/123thakur4/exampulse-ai](https://github.com/123thakur4/exampulse-ai)

---

## Key Features

- **AI-Filtered Current Affairs:** Curates and summarizes exam-relevant news using [Groq](https://console.groq.com/) LLM inference.
- **PDF & Document Processing:** Extracts text from uploaded study materials and newspapers using [PyMuPDF](https://pymupdf.readthedocs.io/) and [RapidOCR](https://github.com/RapidAI/RapidOCR).
- **Automated Daily Briefings:** Scheduled daily updates powered by [Vercel Cron Jobs](https://vercel.com/docs/cron-jobs) (`30 2 * * *`).
- **Push Notifications:** Real-time browser notifications via Web Push (VAPID).
- **Responsive Mobile-Ready UI:** Clean, fast interface built with [Next.js](https://nextjs.org/), [Tailwind CSS](https://tailwindcss.com/), and [Zustand](https://zustand-demo.pmnd.rs/), installable as a Progressive Web App (PWA) on mobile devices.

---

## Tech Stack

### Frontend (`/` — Deployed on [Vercel](https://vercel.com/))
- **Framework:** [Next.js](https://nextjs.org/) (App Router) & [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **State Management:** [Zustand](https://zustand-demo.pmnd.rs/)
- **Notifications:** Web Push (VAPID)
- **Automation:** Vercel Cron Jobs

### Backend (`/ml-service` — Deployed on [Render](https://render.com/))
- **Framework:** [Python 3.11.9](https://www.python.org/) & [FastAPI](https://fastapi.tiangolo.com/) (`uvicorn`)
- **PDF & OCR Engine:** [PyMuPDF](https://pymupdf.readthedocs.io/) (`fitz`) & [RapidOCR](https://github.com/RapidAI/RapidOCR)
- **AI Inference:** [Groq API](https://console.groq.com/)

---

## Project Structure

```text
exampulse-ai/
├── src/                  # Next.js App Router pages, API routes, components, and Zustand stores
├── public/               # Static assets and service worker files
├── ml-service/           # Python FastAPI backend for PDF parsing, OCR, and ML processing
│   ├── main.py           # FastAPI application entry point
│   └── requirements.txt  # Python dependencies
├── vercel.json           # Vercel deployment and daily cron configuration
└── package.json          # Node.js dependencies and scripts