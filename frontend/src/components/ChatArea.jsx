import { useState } from "react";
import { IconMenu, IconSparkles } from "./icons.jsx";
import ChatInput from "./ChatInput.jsx";
import MessageList from "./MessageList.jsx";
import WelcomeScreen from "./WelcomeScreen.jsx";

const API_BASE = import.meta.env.VITE_API_URL ?? "";
const CHAT_URL = API_BASE ? `${API_BASE}/chat` : "/chat";

export default function ChatArea({
  session,
  onUpdateMessages,
  onOpenSidebar,
}) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const messages = session?.messages ?? [];

  async function sendText(text) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMessage = {
      id: `msg-${Date.now()}-u`,
      role: "user",
      content: trimmed,
      timestamp: Date.now(),
    };

    onUpdateMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(CHAT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });

      if (!res.ok) throw new Error(`Request failed (${res.status})`);

      const data = await res.json();
      onUpdateMessages((prev) => [
        ...prev,
        {
          id: `msg-${Date.now()}-a`,
          role: "assistant",
          content: data.response,
          timestamp: Date.now(),
        },
      ]);
    } catch (err) {
      setError(err.message ?? "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    sendText(input);
  }

  return (
    <div className="flex min-w-0 flex-1 flex-col bg-[#0a0a0d]">
      <header className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenSidebar}
            className="rounded-lg p-2 text-zinc-400 hover:bg-white/5 hover:text-white lg:hidden"
            aria-label="Open menu"
          >
            <IconMenu />
          </button>
          <div>
            <h1 className="truncate text-sm font-semibold text-white sm:text-base">
              {session?.title ?? "New chat"}
            </h1>
            <p className="text-xs text-zinc-500">Real-time · Saved locally</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs text-emerald-400 sm:inline">
            Live
          </span>
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500/20 text-violet-300">
            <IconSparkles className="h-4 w-4" />
          </div>
        </div>
      </header>

      {messages.length === 0 && !loading ? (
        <WelcomeScreen onSuggestion={sendText} />
      ) : (
        <MessageList messages={messages} loading={loading} error={error} />
      )}

      <ChatInput
        value={input}
        onChange={setInput}
        onSubmit={handleSubmit}
        loading={loading}
      />
    </div>
  );
}
