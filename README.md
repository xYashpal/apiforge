<div align="center">

#  APIForge

### AI-Powered REST API Builder Platform

**Describe any API in plain English. Get production-ready code in seconds.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20App-5b21b6?style=for-the-badge)](https://apiforge-eta.vercel.app/)
[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)](https://nextjs.org)
[![Groq AI](https://img.shields.io/badge/Groq-LLaMA%203.3-orange?style=for-the-badge)](https://groq.com)
[![Vercel](https://img.shields.io/badge/Deployed-Vercel-000?style=for-the-badge&logo=vercel)](https://vercel.com)

</div>

---

## What is APIForge?

APIForge eliminates the hours developers waste planning and writing boilerplate API code at the start of every project. Type a single sentence — get a complete, production-ready backend specification instantly.

> *"Create API for hospital with patients, doctors and appointments"*
> → Full REST API in 4 seconds.

---

## Features

| Output | What you get |
|--------|-------------|
| **REST Endpoints** | 6–8 fully designed routes with methods, paths, request & response bodies |
| **Database Schema** | Complete SQL CREATE TABLE statements with proper foreign keys |
| **Sample JSON** | Realistic payload data ready for immediate testing |
| **Backend Code** | Complete Express.js app with routes, middleware and CRUD handlers |

- Natural language → production-ready API in seconds
- Collapsible endpoint explorer with method badges (GET / POST / PUT / DELETE)
- One-click copy for all generated code
- Dark theme UI with generation history
- Serverless architecture — scales automatically

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14 + React |
| Backend | Next.js API Routes (serverless) |
| AI Model | LLaMA 3.3 70B via Groq API |
| Deployment | Vercel |

---

## Architecture

```
Browser  →  Next.js Frontend  →  /api/generate (server-side)  →  Groq AI
                ↑                                                      ↓
           Renders 4 tabs  ←──────────── Parsed JSON response ←───────┘
```

The AI call happens entirely server-side — the API key is never exposed to the browser.

---

## Local Setup

```bash
git clone https://github.com/YOUR_USERNAME/apiforge.git
cd apiforge
npm install
```

Create `.env.local`:
```
GROQ_API_KEY=your_key_from_console.groq.com
```

```bash
npm run dev
# Open http://localhost:3000
```

---

## Project Structure

```
apiforge/
├── pages/
│   ├── index.js          # UI — prompt input, tabs, output rendering
│   ├── _app.js           # App wrapper
│   └── api/
│       └── generate.js   # Server-side Groq API handler
├── styles/
│   ├── globals.css
│   └── anim.css
└── package.json
```

---

<div align="center">

Built by **Yashpal Rana**  

</div>
