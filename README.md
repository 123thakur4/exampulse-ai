└── package.json          # Node.js dependencies and scripts
```

---

## Local Development Setup

### Prerequisites
- Node.js 18+ and npm
- Python 3.11.9
- A [Groq API Key](https://console.groq.com/)

### 1. Clone the Repository
```bash
git clone [https://github.com/123thakur4/exampulse-ai.git](https://github.com/123thakur4/exampulse-ai.git)
cd exampulse-ai
```

### 2. Start the Python ML Backend (`ml-service`)
```bash
cd ml-service
python -m venv venv
# Windows:
venv\Scripts\activate
# macOS/Linux:
# source venv/bin/activate

pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```
Create a `.env` file inside `ml-service/` with:
```env
GROQ_API_KEY=your_groq_api_key
PORT=8000
```

### 3. Start the Next.js Frontend
Open a new terminal in the root directory (`exampulse-ai/`):
```bash
npm install
npm run dev
```
Create a `.env.local` file in the root directory with:
```env
ML_SERVICE_URL=http://localhost:8000
GROQ_API_KEY=your_groq_api_key
NEXT_PUBLIC_VAPID_PUBLIC_KEY=your_vapid_public_key
VAPID_PRIVATE_KEY=your_vapid_private_key
VAPID_SUBJECT=mailto:your-email@example.com
CRON_SECRET=your_cron_secret
```
Visit `http://localhost:3000` in your browser.

---

## Cloud Deployment

- **Frontend (Vercel):** Automatically deploys from the `main` branch (`Root Directory: ./`, `Framework Preset: Next.js`). Set `ML_SERVICE_URL` to the live Render backend URL (`https://exampulse-ai-zuy7.onrender.com`).
- **Backend (Render):** Automatically deploys from the `main` branch (`Root Directory: ml-service`, `Build Command: pip install -r requirements.txt`, `Start Command: uvicorn main:app --host 0.0.0.0 --port $PORT`, with `PYTHON_VERSION=3.11.9`).