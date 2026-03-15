# ⚡ APIForge — AI-Powered REST API Builder

> Describe any API in plain English → Get endpoints, DB schema, sample JSON & Express backend instantly.
> Built with **Next.js** + **Groq AI** (LLaMA 3 70B) — 100% free to run and deploy.

---

## 🚀 Live Demo
Deploy to Vercel in 2 minutes (see below).

---

## 🛠 Tech Stack
| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14 + React |
| Backend | Next.js API Routes (serverless) |
| AI Model | LLaMA 3 70B via Groq API |
| Deploy | Vercel (free tier) |

---

## ⚙️ Local Setup

### Step 1 — Get your FREE Groq API Key
1. Go to [https://console.groq.com](https://console.groq.com)
2. Sign up (free, no credit card)
3. Go to **API Keys** → **Create API Key**
4. Copy the key

### Step 2 — Clone & Install
```bash
git clone https://github.com/YOUR_USERNAME/apiforge.git
cd apiforge
npm install
```

### Step 3 — Add your API Key
Create a `.env.local` file in the root:
```
GROQ_API_KEY=gsk_your_key_here
```

### Step 4 — Run locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

---

## 🌐 Deploy to Vercel (Free)

### Option A — Vercel CLI
```bash
npm i -g vercel
vercel
# Follow prompts, then add env variable:
vercel env add GROQ_API_KEY
```

### Option B — Vercel Dashboard
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project** → Import your repo
3. In **Environment Variables**, add:
   - Key: `GROQ_API_KEY`
   - Value: your Groq key
4. Click **Deploy** ✅

---

## ✨ Features
- **Natural language → REST API** in seconds
- **6-8 endpoints** with full CRUD coverage
- **SQL database schema** with foreign keys
- **Sample JSON** with realistic data
- **Express.js backend skeleton** ready to run
- Dark theme, collapsible endpoints, one-click copy
- History of recent generations
- Fully responsive

---

## 📁 Project Structure
```
apiforge/
├── pages/
│   ├── index.js          # Main UI
│   ├── _app.js           # App wrapper
│   └── api/
│       └── generate.js   # Groq API route (backend)
├── styles/
│   ├── globals.css
│   └── anim.css
├── .env.local            # Your API key (never commit this)
├── .gitignore
└── package.json
```

---

## 🔑 Environment Variables
| Variable | Required | Description |
|----------|----------|-------------|
| `GROQ_API_KEY` | ✅ Yes | From [console.groq.com](https://console.groq.com) |

---

## 📄 License
MIT — free to use, modify, and showcase in your portfolio.
