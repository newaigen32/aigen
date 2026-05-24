import { IconSparkles } from "./icons.jsx";

const SUGGESTIONS = [
  {
    title: "Get started",
    prompt: "Hi! What can you help me with today?",
    icon: "👋",
  },
  {
    title: "Write code",
    prompt: "Help me write a Python function to sort a list",
    icon: "💻",
  },
  {
    title: "Brainstorm",
    prompt: "Give me 5 ideas for a weekend project",
    icon: "💡",
  },
  {
    title: "Explain",
    prompt: "Explain Docker containers in simple terms",
    icon: "📚",
  },
];

export default function WelcomeScreen({ onSuggestion }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-8">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-600 shadow-xl shadow-violet-500/30">
        <IconSparkles className="h-8 w-8 text-white" />
      </div>
      <h2 className="mb-2 text-2xl font-semibold tracking-tight text-white">
        How can I help you today?
      </h2>
      <p className="mb-8 max-w-md text-center text-sm text-zinc-400">
        Start a conversation. Your recent chats are saved in the sidebar.
      </p>

      <div className="grid w-full max-w-2xl gap-3 sm:grid-cols-2">
        {SUGGESTIONS.map((item) => (
          <button
            key={item.title}
            type="button"
            onClick={() => onSuggestion(item.prompt)}
            className="group flex flex-col items-start rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-left transition hover:border-violet-500/40 hover:bg-violet-500/10"
          >
            <span className="mb-2 text-2xl">{item.icon}</span>
            <span className="text-sm font-medium text-zinc-200 group-hover:text-white">
              {item.title}
            </span>
            <span className="mt-1 line-clamp-2 text-xs text-zinc-500">
              {item.prompt}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
