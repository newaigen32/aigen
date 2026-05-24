import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "chat-sessions";

function loadSessions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    return parsed.filter(
      (s) => s && typeof s.id === "string" && Array.isArray(s.messages)
    );
  } catch {
    return null;
  }
}

function createEmptySession() {
  const now = Date.now();
  return {
    id: `chat-${now}`,
    title: "New chat",
    messages: [],
    updatedAt: now,
    createdAt: now,
  };
}

function getInitialState() {
  const saved = loadSessions();
  if (saved?.length) {
    const activeId = saved[0].id;
    return { sessions: saved, activeId };
  }
  const session = createEmptySession();
  return { sessions: [session], activeId: session.id };
}

export function useChatSessions() {
  const [{ sessions, activeId }, setState] = useState(getInitialState);

  const setSessions = useCallback((updater) => {
    setState((prev) => ({
      ...prev,
      sessions: typeof updater === "function" ? updater(prev.sessions) : updater,
    }));
  }, []);

  const setActiveId = useCallback((id) => {
    setState((prev) => ({ ...prev, activeId: id }));
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
  }, [sessions]);

  const activeSession =
    sessions.find((s) => s.id === activeId) ?? sessions[0];

  const setActiveMessages = useCallback((updater) => {
    setState((prev) => ({
      ...prev,
      sessions: prev.sessions.map((s) => {
        if (s.id !== prev.activeId) return s;
        const messages =
          typeof updater === "function" ? updater(s.messages) : updater;
        const firstUser = messages.find((m) => m.role === "user");
        const title =
          firstUser?.content?.slice(0, 42) ||
          (messages.length ? "Chat" : "New chat");
        return {
          ...s,
          messages,
          title: title.length >= 42 ? `${title}…` : title,
          updatedAt: Date.now(),
        };
      }),
    }));
  }, []);

  const newChat = useCallback(() => {
    const session = createEmptySession();
    setState((prev) => ({
      sessions: [session, ...prev.sessions],
      activeId: session.id,
    }));
    return session.id;
  }, []);

  const selectChat = useCallback((id) => setActiveId(id), [setActiveId]);

  const deleteChat = useCallback((id) => {
    setState((prev) => {
      const next = prev.sessions.filter((s) => s.id !== id);
      if (!next.length) {
        const fresh = createEmptySession();
        return { sessions: [fresh], activeId: fresh.id };
      }
      return {
        sessions: next,
        activeId: id === prev.activeId ? next[0].id : prev.activeId,
      };
    });
  }, []);

  const clearAllChats = useCallback(() => {
    const fresh = createEmptySession();
    setState({ sessions: [fresh], activeId: fresh.id });
  }, []);

  return {
    sessions,
    activeSession,
    activeId,
    setActiveMessages,
    newChat,
    selectChat,
    deleteChat,
    clearAllChats,
  };
}
