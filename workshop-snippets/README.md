# Workshop Snippets Guide

This folder contains all the pre-built components, API routes, and page examples you'll need during the workshop. Use these snippets to save time on boilerplate code so you can focus on learning AI concepts!

## 📁 Folder Structure

```
workshop-snippets/
├── components/         # UI Components (Tailwind styled)
├── api-routes/         # API route implementations
├── pages/              # Full page examples
└── README.md          # This file
```

## 🎨 Components

Pre-built, styled UI components ready to use. All components use Tailwind CSS for styling.

### `MovieCard.tsx`
Displays a single movie with poster, title, year, rating, and overview.

**When to use:** Showing individual movie results

**Props:**
- `title: string` - Movie title
- `year?: number` - Release year
- `rating?: number` - Rating out of 10
- `overview?: string` - Plot summary
- `posterPath?: string` - TMDB poster path

**Usage:**
```tsx
import { MovieCard } from '@/components/MovieCard';

<MovieCard
  title="Inception"
  year={2010}
  rating={8.8}
  overview="A thief who steals corporate secrets..."
  posterPath="/path-from-tmdb"
/>
```

---

### `ChatMessage.tsx`
Displays a single message in the chat interface with different styles for user and assistant messages.

**When to use:** Building chat interfaces (Module 1.3)

**Props:**
- `role: 'user' | 'assistant'` - Message sender
- `content: string` - Message text

**Usage:**
```tsx
import { ChatMessage } from '@/components/ChatMessage';

<ChatMessage role="assistant" content="I recommend Inception!" />
```

---

### `ChatInput.tsx`
Input form for chat messages with submit button.

**When to use:** Chat interfaces (Module 1.3)

**Props:**
- `value: string` - Input value
- `onChange: (e) => void` - Change handler
- `onSubmit: (e) => void` - Submit handler
- `disabled?: boolean` - Disable input
- `placeholder?: string` - Placeholder text

**Usage:**
```tsx
import { ChatInput } from '@/components/ChatInput';

<ChatInput
  value={input}
  onChange={handleInputChange}
  onSubmit={handleSubmit}
  placeholder="Ask about movies..."
/>
```

---

### `LoadingIndicator.tsx`
Animated loading spinner with customizable message.

**When to use:** Showing loading states

**Props:**
- `message?: string` - Loading message (default: "Processing...")

**Usage:**
```tsx
import { LoadingIndicator } from '@/components/LoadingIndicator';

{isLoading && <LoadingIndicator message="AI is thinking..." />}
```

---

### `ToolInvocation.tsx`
Displays tool calls made by the agent with input arguments and results.

**When to use:** Visualizing agent behavior (Module 3.3)

**Props:**
- `toolName: string` - Name of the tool
- `args: any` - Tool input arguments
- `result?: any` - Tool execution result
- `state: 'call' | 'result'` - Current state

**Usage:**
```tsx
import { ToolInvocation } from '@/components/ToolInvocation';

{message.toolInvocations?.map((tool) => (
  <ToolInvocation
    toolName={tool.toolName}
    args={tool.args}
    result={tool.result}
    state={tool.state}
  />
))}
```

---

### `MovieUIComponents.tsx`
Three components for Generative UI: `SingleMovieCard`, `MovieComparison`, `MovieStats`

**When to use:** Generative UI (Module 2.3)

**Usage:**
```tsx
import { SingleMovieCard, MovieComparison, MovieStats } from '@/components/MovieUIComponents';

{object?.type === 'single-movie' && <SingleMovieCard {...object} />}
{object?.type === 'comparison' && <MovieComparison {...object} />}
{object?.type === 'stats' && <MovieStats {...object} />}
```

## 🔌 API Routes

Example API route implementations for different workshop modules.

### `chat-basic-route.ts` (Module 1.2)
Basic streaming chat with Claude using `streamText`.

**To use:** Copy to `app/api/chat/route.ts`

**Features:**
- Streaming responses
- Movie expert system prompt
- Basic conversational AI

---

### `chat-agent-route.ts` (Module 3.2)
Advanced agent with TMDB API tools.

**To use:** Copy to `app/api/chat/route.ts`

**Features:**
- Four TMDB tools: searchMovies, getMovieDetails, getRecommendations, getTrending
- Multi-step agent workflow with `maxSteps: 5`
- Real API integration

**Required:** TMDB_API_KEY in `.env.local`

---

### `watchlist-route.ts` (Module 2.2)
Generate structured movie watchlists using `streamObject`.

**To use:** Copy to `app/api/watchlist/route.ts`

**Features:**
- Structured output with Zod schema
- Themed movie collections
- Progressive streaming

---

### `movie-ui-route.ts` (Module 2.3)
Generative UI endpoint using discriminated unions.

**To use:** Copy to `app/api/movie-ui/route.ts`

**Features:**
- AI chooses component type
- Three UI variants: single-movie, comparison, stats
- Discriminated union pattern

## 📄 Pages

Complete page implementations you can reference or copy.

### `chat-page.tsx` (Module 1.3)
Basic chat interface using `useChat` hook.

**To use:** Reference or copy sections to `app/page.tsx`

**Features:**
- Real-time streaming chat
- Message history
- Loading states

---

### `chat-agent-page.tsx` (Module 3.3)
Chat interface with tool invocation visualization.

**To use:** Copy to `app/page.tsx` when building the agent

**Features:**
- Tool call display
- Agent status visualization
- TMDB integration

---

### `watchlist-page.tsx` (Module 2.2)
Watchlist generator page using `useObject` hook.

**To use:** Create `app/watchlist/page.tsx`

**Features:**
- Structured data generation
- Progressive rendering
- Watchlist display

---

### `movie-ui-page.tsx` (Module 2.3)
Generative UI demonstration page.

**To use:** Create `app/movie-ui/page.tsx`

**Features:**
- Dynamic component selection
- Multiple UI variants
- Example prompts

## 💡 How to Use During Workshop

### Method 1: Copy Entire Files
When the instructor says "create this file", copy the entire snippet.

```bash
# Example: Copy component to your project
cp workshop-snippets/components/ChatMessage.tsx components/ChatMessage.tsx
```

### Method 2: Reference and Type
Use snippets as reference while typing along with the instructor.

### Method 3: Copy and Modify
Copy snippets and modify them to experiment with different approaches.

## 🎯 Workshop Timeline

**Hour 1: Foundation**
- Use: `chat-basic-route.ts`, `ChatMessage.tsx`, `ChatInput.tsx`, `LoadingIndicator.tsx`, `chat-page.tsx`

**Hour 2: Structured Data & Gen UI**
- Use: `watchlist-route.ts`, `watchlist-page.tsx`, `movie-ui-route.ts`, `MovieUIComponents.tsx`, `movie-ui-page.tsx`

**Hour 3: Agents**
- Use: `chat-agent-route.ts`, `ToolInvocation.tsx`, `chat-agent-page.tsx`

## 🔧 Creating Components Folder

The project doesn't have a `components/` folder by default. Create it when needed:

```bash
mkdir components
```

Then copy components from `workshop-snippets/components/` to `components/`:

```bash
cp workshop-snippets/components/ChatMessage.tsx components/
```

## ⚠️ Important Notes

1. **Import Paths:** When copying components, update import paths:
   - Change relative paths as needed
   - Use `@/components/...` for component imports

2. **Environment Variables:** API routes with TMDB need:
   ```env
   TMDB_API_KEY=your_key_here
   ```

3. **Dependencies:** All required packages are already in `package.json`:
   - `ai` - Vercel AI SDK
   - `@ai-sdk/anthropic` - Anthropic provider
   - `zod` - Schema validation

4. **Styling:** All components use Tailwind CSS classes. No additional CSS files needed!

## 🎨 Customization Ideas

After the workshop, try customizing:

- Change color schemes (purple/blue → your brand colors)
- Add more TMDB tools (search by actor, genre, etc.)
- Create new UI components for different data types
- Enhance error handling and loading states

## 📚 Additional Resources

- **Vercel AI SDK Docs:** [sdk.vercel.ai](https://sdk.vercel.ai)
- **TMDB API Docs:** [developers.themoviedb.org](https://developers.themoviedb.org)
- **Anthropic Docs:** [docs.anthropic.com](https://docs.anthropic.com)

---

**Pro Tip:** Keep this file open in a separate editor tab during the workshop for quick reference! 🚀
