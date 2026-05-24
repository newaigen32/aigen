import { Component } from "react";

export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#0a0a0d] p-6 text-center text-zinc-200">
          <h1 className="text-lg font-semibold">Something went wrong</h1>
          <p className="max-w-md text-sm text-zinc-400">
            {this.state.error.message}
          </p>
          <button
            type="button"
            onClick={() => {
              localStorage.removeItem("chat-sessions");
              window.location.reload();
            }}
            className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-500"
          >
            Clear saved chats & reload
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
