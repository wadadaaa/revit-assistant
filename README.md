# CineMatch AI - Workshop Starter Project

Welcome to **React Ladies 2025 - Full-stack AI Agents Workshop**! 🎬

This is your starter project for building CineMatch AI, a complete AI-powered movie assistant using Next.js, React, Vercel AI SDK, and Anthropic Claude.

## 🚀 What You'll Build

In this workshop, you'll create a fully functional AI movie assistant featuring:

- **Streaming Chat Interfaces** - Real-time conversations with Claude about movies
- **Structured Data Generation** - AI-curated movie watchlists with Zod schemas
- **Generative UI** - Dynamic component selection by AI using discriminated unions
- **Autonomous Agents** - Multi-step workflows with real TMDB API integration

## 📋 Prerequisites

Before starting the workshop, make sure you have:

- **Node.js 18+** installed ([Download here](https://nodejs.org/))
- **Code Editor** (VS Code recommended)
- **Git** installed
- **Anthropic API Key** ([Get one here](https://console.anthropic.com/))
- **TMDB API Key** ([Get free key here](https://www.themoviedb.org/settings/api)) - takes 2 minutes!

## 🛠️ Setup Instructions

### 1. Clone or Download This Repository

```bash
# If cloning from GitHub
git clone <repository-url>
cd cinematch-ai-starter

# Or if you downloaded the zip, extract it and navigate to the folder
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages:
- `next` - Next.js 14 framework
- `react` & `react-dom` - React 18
- `ai` - Vercel AI SDK
- `@ai-sdk/anthropic` - Anthropic provider for AI SDK
- `zod` - Schema validation
- TypeScript, Tailwind CSS, and other dev dependencies

### 3. Configure Environment Variables

**Important:** You need API keys to use the AI features!

1. Copy the example environment file:
```bash
cp .env.local.example .env.local
```

2. Open `.env.local` and add your API keys:

```env
ANTHROPIC_API_KEY=your_actual_anthropic_key
TMDB_API_KEY=your_actual_tmdb_key
```

#### How to Get Your API Keys:

**Anthropic API Key:**
1. Go to [https://console.anthropic.com/](https://console.anthropic.com/)
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new API key
5. Copy and paste it into `.env.local`

**TMDB API Key:**
1. Go to [https://www.themoviedb.org/signup](https://www.themoviedb.org/signup)
2. Create a free account
3. Go to Settings → API
4. Request an API key (choose "Developer" option)
5. Fill out the simple form (takes 2 minutes)
6. Copy the API key and paste it into `.env.local`

### 4. Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. You should see the workshop landing page!

## 📁 Project Structure

```
cinematch-ai-starter/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Landing page
│   └── globals.css         # Global styles with Tailwind
├── workshop-snippets/      # 📦 All code snippets for the workshop
│   ├── components/         # Pre-built UI components
│   │   ├── MovieCard.tsx
│   │   ├── ChatMessage.tsx
│   │   ├── ToolInvocation.tsx
│   │   ├── LoadingIndicator.tsx
│   │   ├── ChatInput.tsx
│   │   └── MovieUIComponents.tsx
│   ├── api-routes/         # Example API route implementations
│   │   ├── chat-basic-route.ts
│   │   ├── chat-agent-route.ts
│   │   ├── watchlist-route.ts
│   │   └── movie-ui-route.ts
│   ├── pages/              # Example page implementations
│   │   ├── chat-page.tsx
│   │   ├── chat-agent-page.tsx
│   │   ├── watchlist-page.tsx
│   │   └── movie-ui-page.tsx
│   └── README.md           # Guide for using snippets
├── .env.local.example      # Environment variables template
├── .gitignore              # Git ignore rules
├── package.json            # Project dependencies
└── README.md               # This file!
```

## 🎯 Workshop Modules

The workshop is divided into three main sections:

### Hour 1: Foundation - Movie Chat Interface
- Set up streaming chat with Claude
- Implement basic movie recommendations
- Apply prompt engineering techniques

### Hour 2: Structured Data & Generative UI
- Generate structured watchlists with Zod
- Create discriminated unions for UI selection
- Build dynamic component rendering

### Hour 3: Autonomous Movie Agent
- Integrate real TMDB API
- Implement tool calling with multiple tools
- Visualize agent behavior in the UI

## 📚 Using Workshop Snippets

All UI components and code examples are available in the `workshop-snippets/` folder. During the workshop, you'll copy and adapt these snippets as needed.

See `workshop-snippets/README.md` for detailed information about each component and how to use them.

## 🔧 Tech Stack

- **Next.js 14** - React framework with App Router
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Vercel AI SDK** - AI integration made easy
- **Anthropic Claude** - Advanced language model
- **Zod** - Schema validation
- **TMDB API** - Real movie data

## ⚡ Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 🐛 Troubleshooting

### Dependencies Won't Install
```bash
# Clear npm cache and try again
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Development Server Won't Start
- Make sure port 3000 is not in use
- Check that Node.js version is 18 or higher: `node -v`
- Verify all dependencies installed successfully

### API Errors
- Ensure `.env.local` file exists in the root directory
- Verify API keys are correct (no extra spaces or quotes)
- Restart the dev server after adding environment variables
- Check that your Anthropic API key has credits available

### TMDB API Issues
- Verify your TMDB API key is activated (can take 15 minutes after signup)
- Check that you're using the API key, not the API Read Access Token
- Ensure you've accepted the API terms of service

### TypeScript Errors
- Run `npm run build` to check for type errors
- Make sure all dependencies are installed
- Restart your code editor's TypeScript server

## 📖 Resources

- [Vercel AI SDK Documentation](https://sdk.vercel.ai/docs)
- [Anthropic Claude Documentation](https://docs.anthropic.com/)
- [TMDB API Documentation](https://developers.themoviedb.org/3)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 🎓 Workshop Tips

1. **Follow Along** - Code alongside the instructor for best results
2. **Ask Questions** - No question is too small!
3. **Experiment** - Try modifying prompts and parameters
4. **Use Snippets** - Save time by using pre-built components
5. **Have Fun** - You're building something cool! 🚀

## 📝 License

This workshop starter project is provided for educational purposes.

- Vercel AI SDK: Apache 2.0
- Next.js: MIT License
- See respective libraries for their licenses

## 👨‍🏫 Instructor

**Nir Kaufman** | 2025

---

**Ready to build your AI movie assistant?** Let's get started! 🎬✨

If you encounter any issues during setup, please let the instructor know before the workshop begins.
