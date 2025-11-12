# 🏗️ Revit Assistant

Your AI companion for Revit. Get instant answers to modeling questions, workflow guidance, and troubleshooting help - no coding required!

## 🎯 What It Does

Revit Assistant is an AI agent designed for **Revit users** who want to work smarter. It uses autonomous AI with tool-calling to:

- 🔍 Search official Revit help and documentation
- 📋 Find step-by-step workflows and tutorials
- ✨ Discover best practices and standards
- 🔧 Troubleshoot errors and performance issues
- 📚 Access 81+ curated MEP resources

The agent understands your question, searches multiple sources (including a curated database of 81 Revit MEP resources), and gives you clear, practical answers - **no programming knowledge needed**.

## ✨ Features

- **Smart AI Agent** - GPT-4o powered with autonomous tool calling
- **Curated Resources** - 81 handpicked Revit MEP tutorials and guides
- **Response Caching** - Fast repeat queries with intelligent caching
- **Clean UI/UX** - Minimalist, professional design for BIM professionals
- **Real-time Streaming** - See answers as they're generated

## 👥 Who It's For

- **Architects & Engineers** - Using Revit daily for design
- **BIM Coordinators** - Managing projects and standards
- **MEP Engineers** - Working with plumbing, HVAC, and electrical systems
- **Revit Modelers** - Creating and editing families
- **Anyone learning Revit** - From beginners to advanced users

**Not for developers** - This tool focuses on using Revit's UI and built-in features, not coding or API development.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ ([Download](https://nodejs.org/))
- OpenAI API key ([Get one](https://platform.openai.com/api-keys))

### Local Development

```bash
# Clone the repository
git clone <your-repo-url>
cd revit-ai

# Install dependencies
npm install

# Configure environment
cp .env.local.example .env.local
# Edit .env.local and add your OPENAI_API_KEY

# Start the development server
npm run dev
```

Open **http://localhost:3000** in your browser.

## 🌐 Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=<your-repo-url>)

### Deployment Steps

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Add environment variable: `OPENAI_API_KEY`
   - Click "Deploy"

3. **Environment Variables**
   Make sure to add in Vercel dashboard:
   - `OPENAI_API_KEY` - Your OpenAI API key

## 💬 Example Questions

Try asking about:

- **Modeling**: "How do I create curtain walls with custom patterns?"
- **Families**: "What's the best way to create a parametric family?"
- **Documentation**: "How can I automatically number my sheets?"
- **Performance**: "Why is my Revit model running slow?"
- **MEP**: "How do I configure sanitary pipe slopes?"
- **Worksharing**: "What are best practices for worksets?"

## 🔧 How It Works

The agent uses 4 specialized tools:

1. **searchRevitHelp** - Searches official documentation and curated resources
2. **findWorkflowSolutions** - Finds tutorials and step-by-step guides
3. **getBestPractices** - Provides BIM standards and recommendations
4. **troubleshootIssues** - Helps solve common problems

All responses are cached for 1-4 hours depending on the tool, making repeat queries instant.

## 📦 Tech Stack

- **Framework**: Next.js 15 with App Router
- **AI**: OpenAI GPT-4o with Vercel AI SDK
- **Styling**: Tailwind CSS
- **Deployment**: Vercel
- **Caching**: In-memory with TTL

## 📚 Resources Database

The project includes 81 curated Revit MEP resources covering:
- Revit MEP best practices
- Plumbing system configuration
- Pipe slope and sizing
- View templates and project setup
- Drainage systems
- Worksets and worksharing
- And much more!

## 🔒 Security

- Environment variables are never committed (`.env*.local` in `.gitignore`)
- API keys are only stored in Vercel environment variables
- No sensitive data is logged or cached

## 📄 License

MIT License - feel free to use for your projects!

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Built with ❤️ for the BIM community**
