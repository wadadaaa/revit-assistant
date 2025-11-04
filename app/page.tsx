export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-white flex flex-col">
      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4">
        <div className="text-center space-y-8 max-w-4xl mx-auto">
          {/* Main Title */}
          <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-purple-700 bg-clip-text text-transparent drop-shadow-sm">
            React Ladies 25`
          </h1>

          {/* Subtitle */}
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-700">
            Full-stack AI Agents
          </h2>

          {/* Decorative Divider */}
          <div className="flex items-center justify-center gap-4 py-4">
            <div className="h-1 w-20 bg-gradient-to-r from-transparent to-purple-400 rounded"></div>
            <div className="text-4xl">🎬</div>
            <div className="h-1 w-20 bg-gradient-to-l from-transparent to-blue-400 rounded"></div>
          </div>

          {/* Workshop Description */}
          <div className="space-y-6 text-gray-600 text-lg max-w-2xl mx-auto">
            <p className="leading-relaxed">
              Welcome to the <span className="font-semibold text-purple-700">CineMatch AI Workshop</span>!
              Build a complete AI-powered movie assistant from scratch using cutting-edge technologies.
            </p>

            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-purple-100">
              <h3 className="font-semibold text-purple-700 mb-4 text-xl">What You&apos;ll Build:</h3>
              <ul className="space-y-3 text-left">
                <li className="flex items-start gap-3">
                  <span className="text-purple-500 font-bold">✓</span>
                  <span>Streaming chat interfaces with real-time AI responses</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-500 font-bold">✓</span>
                  <span>Structured data generation for movie watchlists</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-purple-500 font-bold">✓</span>
                  <span>Generative UI where AI chooses components</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-500 font-bold">✓</span>
                  <span>Autonomous agents with real TMDB API integration</span>
                </li>
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-xl p-6 shadow-md">
              <h3 className="font-semibold text-gray-800 mb-3">Tech Stack:</h3>
              <div className="flex flex-wrap justify-center gap-3 text-sm">
                <span className="px-4 py-2 bg-white rounded-full shadow-sm font-medium text-gray-700">
                  Next.js 14
                </span>
                <span className="px-4 py-2 bg-white rounded-full shadow-sm font-medium text-gray-700">
                  React 18
                </span>
                <span className="px-4 py-2 bg-white rounded-full shadow-sm font-medium text-gray-700">
                  Vercel AI SDK
                </span>
                <span className="px-4 py-2 bg-white rounded-full shadow-sm font-medium text-gray-700">
                  Anthropic Claude
                </span>
                <span className="px-4 py-2 bg-white rounded-full shadow-sm font-medium text-gray-700">
                  TypeScript
                </span>
                <span className="px-4 py-2 bg-white rounded-full shadow-sm font-medium text-gray-700">
                  Tailwind CSS
                </span>
                <span className="px-4 py-2 bg-white rounded-full shadow-sm font-medium text-gray-700">
                  TMDB API
                </span>
              </div>
            </div>

            {/* Getting Started */}
            <div className="pt-6">
              <p className="text-base text-gray-500 mb-4">
                📖 Check the <span className="font-semibold text-purple-600">README.md</span> for setup instructions
              </p>
              <p className="text-base text-gray-500">
                📁 Find all code snippets in the <span className="font-semibold text-blue-600">workshop-snippets</span> folder
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="p-6 text-left">
        <p className="text-sm text-gray-500">
          Nir Kaufman | 2025
        </p>
      </footer>
    </div>
  );
}
