import { useEffect, useRef } from "react";
import { IconBot, IconUser } from "./icons.jsx";

function formatTime(ts) {
  return new Date(ts).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function MessageBubble({ message }) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex gap-3 ${isUser ? "flex-row-reverse" : ""} animate-in fade-in slide-in-from-bottom-2 duration-300`}
    >
      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
          isUser
            ? "bg-gradient-to-br from-amber-400 to-orange-500"
            : "bg-gradient-to-br from-violet-500 to-fuchsia-600"
        }`}
      >
        {isUser ? (
          <IconUser className="h-4 w-4 text-white" />
        ) : (
          <IconBot className="h-4 w-4 text-white" />
        )}
      </div>

      <div className={`max-w-[min(100%,36rem)] ${isUser ? "items-end" : ""}`}>
        <div className="mb-1 flex items-center gap-2">
          <span className="text-xs font-medium text-zinc-400">
            {isUser ? "You" : "newai"}
          </span>
          {message.timestamp && (
            <span className="text-[10px] text-zinc-600">
              {formatTime(message.timestamp)}
            </span>
          )}
        </div>
        <div
          className={`rounded-2xl px-4 py-3 text-[15px] leading-relaxed shadow-sm ${
            isUser
              ? "rounded-tr-md bg-gradient-to-br from-violet-600 to-violet-700 text-white"
              : "rounded-tl-md border border-white/10 bg-[#1a1a22] text-zinc-100"
          }`}
        >
          {message.content}
        </div>
      </div>
    </div>
  );
}

export default function MessageList({ messages, loading, error }) {
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-6">
        {messages.map((msg, i) => (
          <MessageBubble key={msg.id ?? i} message={msg} />
        ))}

        {loading && (
          <div className="flex gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-600">
              <IconBot className="h-4 w-4 text-white" />
            </div>
            <div className="rounded-2xl rounded-tl-md border border-white/10 bg-[#1a1a22] px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="flex gap-1">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-violet-400 [animation-delay:-0.3s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-violet-400 [animation-delay:-0.15s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-violet-400" />
                </span>
                <span className="text-sm text-zinc-400">newai is typing…</span>
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-center text-sm text-red-300">
            {error}
          </div>
        )}

        <div ref={endRef} />
      </div>
    </div>
  );
}
