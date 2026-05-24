import { useState } from "react";
import ChatArea from "./components/ChatArea.jsx";
import Sidebar from "./components/Sidebar.jsx";
import { useChatSessions } from "./hooks/useChatSessions.js";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const {
    sessions,
    activeSession,
    activeId,
    setActiveMessages,
    newChat,
    selectChat,
    deleteChat,
    clearAllChats,
  } = useChatSessions();

  return (
    <div className="flex h-screen overflow-hidden bg-[#0a0a0d] text-zinc-100">
      <Sidebar
        sessions={sessions}
        activeId={activeId}
        onSelect={selectChat}
        onNewChat={newChat}
        onDelete={deleteChat}
        onClearAll={clearAllChats}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <ChatArea
        key={activeId}
        session={activeSession}
        onUpdateMessages={setActiveMessages}
        onOpenSidebar={() => setSidebarOpen(true)}
      />
    </div>
  );
}
