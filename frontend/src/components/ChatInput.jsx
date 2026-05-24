import { IconSend } from "./icons.jsx";

export default function ChatInput({ value, onChange, onSubmit, loading, disabled }) {
  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSubmit(e);
    }
  }

  return (
    <div className="border-t border-white/10 bg-[#0a0a0d]/80 px-4 py-4 backdrop-blur-xl">
      <form
        onSubmit={onSubmit}
        className="mx-auto flex max-w-3xl flex-col gap-2"
      >
        <div className="flex items-end gap-2 rounded-2xl border border-white/10 bg-[#141418] p-2 shadow-lg shadow-black/20 focus-within:border-violet-500/50 focus-within:ring-1 focus-within:ring-violet-500/30">
          <textarea
            rows={1}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Message newai… (Enter to send, Shift+Enter for new line)"
            disabled={loading || disabled}
            className="max-h-32 min-h-[44px] flex-1 resize-none bg-transparent px-3 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={loading || disabled || !value.trim()}
            className="mb-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-600 text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Send message"
          >
            <IconSend className="h-4 w-4" />
          </button>
        </div>
        <p className="text-center text-[10px] text-zinc-600">
          newai can make mistakes. Verify important information.
        </p>
      </form>
    </div>
  );
}
