import { useMemo, useState } from "react";
import {
  IconPlus,
  IconSearch,
  IconSettings,
  IconSparkles,
  IconTrash,
  IconX,
} from "./icons.jsx";

function formatRelativeTime(ts) {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(ts).toLocaleDateString();
}

export default function Sidebar({
  sessions,
  activeId,
  onSelect,
  onNewChat,
  onDelete,
  onClearAll,
  isOpen,
  onClose,
}) {
  const [query, setQuery] = useState("");
  const [showSettings, setShowSettings] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const sorted = [...sessions].sort((a, b) => b.updatedAt - a.updatedAt);
    if (!q) return sorted;
    return sorted.filter((s) => s.title.toLowerCase().includes(q));
  }, [sessions, query]);

  const grouped = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const weekAgo = new Date(today);
    weekAgo.setDate(weekAgo.getDate() - 7);

    const groups = { Today: [], Yesterday: [], "Previous 7 days": [], Older: [] };
    for (const s of filtered) {
      const d = new Date(s.updatedAt);
      if (d >= today) groups.Today.push(s);
      else if (d >= yesterday) groups.Yesterday.push(s);
      else if (d >= weekAgo) groups["Previous 7 days"].push(s);
      else groups.Older.push(s);
    }
    return Object.entries(groups).filter(([, items]) => items.length > 0);
  }, [filtered]);

  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[min(100%,20rem)] flex-col border-r border-white/10 bg-[#0f0f12] transition-transform duration-300 lg:static lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "max-lg:-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-lg shadow-violet-500/25">
              <IconSparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">newai</p>
              <p className="flex items-center gap-1.5 text-xs text-emerald-400">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                Online
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-zinc-400 hover:bg-white/5 hover:text-white lg:hidden"
          >
            <IconX />
          </button>
        </div>

        <div className="space-y-3 p-3">
          <button
            type="button"
            onClick={onNewChat}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-violet-500/40 bg-violet-500/10 px-4 py-2.5 text-sm font-medium text-violet-200 transition hover:bg-violet-500/20"
          >
            <IconPlus className="h-4 w-4" />
            New chat
          </button>

          <div className="relative">
            <IconSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search chats…"
              className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-9 pr-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-violet-500/50 focus:outline-none focus:ring-1 focus:ring-violet-500/30"
            />
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-2 pb-2">
          {grouped.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-zinc-500">
              No chats found
            </p>
          ) : (
            grouped.map(([label, items]) => (
              <div key={label} className="mb-4">
                <p className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                  {label}
                </p>
                <ul className="space-y-0.5">
                  {items.map((session) => (
                    <li key={session.id}>
                      <div
                        className={`group flex items-center gap-1 rounded-xl transition ${
                          session.id === activeId
                            ? "bg-white/10"
                            : "hover:bg-white/5"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            onSelect(session.id);
                            onClose();
                          }}
                          className="min-w-0 flex-1 px-3 py-2.5 text-left"
                        >
                          <p className="truncate text-sm font-medium text-zinc-200">
                            {session.title}
                          </p>
                          <p className="mt-0.5 text-xs text-zinc-500">
                            {formatRelativeTime(session.updatedAt)}
                            {session.messages.length > 0 &&
                              ` · ${session.messages.length} msgs`}
                          </p>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDelete(session.id)}
                          className="mr-1 rounded-lg p-2 text-zinc-500 opacity-0 transition hover:bg-red-500/10 hover:text-red-400 group-hover:opacity-100"
                          aria-label="Delete chat"
                        >
                          <IconTrash />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))
          )}
        </nav>

        <div className="border-t border-white/10 p-3">
          <div className="mb-2 flex flex-wrap gap-1.5">
            {["General", "Code", "Writing"].map((mode) => (
              <button
                key={mode}
                type="button"
                className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-zinc-400 transition hover:border-violet-500/30 hover:text-violet-200"
              >
                {mode}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowSettings((v) => !v)}
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-zinc-400 transition hover:bg-white/5 hover:text-zinc-200"
          >
            <IconSettings className="h-4 w-4" />
            Settings & options
          </button>

          {showSettings && (
            <div className="mt-2 space-y-1 rounded-xl border border-white/10 bg-zinc-900/80 p-2 text-sm">
              <button
                type="button"
                className="w-full rounded-lg px-3 py-2 text-left text-zinc-300 hover:bg-white/5"
              >
                Export chat history
              </button>
              <button
                type="button"
                className="w-full rounded-lg px-3 py-2 text-left text-zinc-300 hover:bg-white/5"
              >
                Keyboard shortcuts
              </button>
              <button
                type="button"
                onClick={onClearAll}
                className="w-full rounded-lg px-3 py-2 text-left text-red-400 hover:bg-red-500/10"
              >
                Clear all chats
              </button>
            </div>
          )}

          <div className="mt-3 flex items-center gap-3 rounded-xl bg-white/5 px-3 py-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-sm font-bold text-white">
              G
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-zinc-200">Guest</p>
              <p className="truncate text-xs text-zinc-500">newai chat</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
