
import { Paperclip, ArrowUp, Loader2 } from "lucide-react";

function ChatInput({ message, setMessage, onSend, isLoading = false }) {

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedMessage = message.trim();

    if (!trimmedMessage || isLoading) return;

    onSend(trimmedMessage);
  };

  return (
    <div className="w-full max-w-3xl mt-14">
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-violet-400/20 bg-[#17121F]/90 shadow-[0_0_50px_rgba(124,58,237,0.08)] p-5"
      >
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask Cognify anything about your documents..."
          rows={3}
          disabled={isLoading}
          className="w-full bg-transparent resize-none outline-none text-white placeholder:text-gray-500 text-sm leading-relaxed disabled:opacity-60"
        />

        <div className="flex items-center justify-between mt-3">
          <button
            type="button"
            disabled={isLoading}
            className="flex items-center gap-2 text-gray-400 hover:text-violet-300 transition text-xs disabled:opacity-40"
          >
            <Paperclip size={16} />
            Attach
          </button>

          <button
            type="submit"
            disabled={!message.trim() || isLoading}
            className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-purple-700 hover:from-violet-400 hover:to-purple-600 flex items-center justify-center transition shadow-lg shadow-purple-900/30 disabled:opacity-40"
          >
            {isLoading ? (
              <Loader2 size={19} className="animate-spin" />
            ) : (
              <ArrowUp size={19} />
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ChatInput;
