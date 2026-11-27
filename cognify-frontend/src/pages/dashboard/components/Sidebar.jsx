
import {
  Plus,
  MessageSquare,
  User,
  LogOut,
  Sparkles,
  X,
} from "lucide-react";

function Sidebar({
  user,
  onLogout,
  isOpen,
  onClose,
  conversations = [],
  activeConversationId,
  onNewChat,
  onSelectConversation,
}) {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/60 md:hidden"
        />
      )}

      <aside
        className={`
          fixed md:sticky md:top-0 inset-y-0 left-0 z-50
          w-[260px] h-screen shrink-0 self-start
          bg-[#0B0A0F] border-r border-white/5
          flex flex-col p-5 overflow-y-auto
          transform transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-purple-800 flex items-center justify-center">
              <Sparkles size={20} />
            </div>

            <h1 className="text-2xl font-bold tracking-wide">
              Cognify<span className="text-violet-400">.</span>
            </h1>
          </div>

          <button
            onClick={onClose}
            className="md:hidden text-gray-400 hover:text-white"
          >
            <X size={21} />
          </button>
        </div>

        {/* New Chat */}
        <button
          onClick={onNewChat}
          className="w-full flex items-center gap-3 p-3 rounded-xl bg-violet-600/15 border border-violet-500/20 hover:bg-violet-600/25 transition text-sm font-medium"
        >
          <Plus size={18} className="text-violet-400" />
          New Chat
        </button>

        {/* Chat History */}
        <div className="mt-9 flex-1 min-h-0">
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-4">
            Chat History
          </p>

          <div className="space-y-2">
            {conversations.length === 0 ? (
              <p className="text-xs text-gray-500 px-3 py-2">
                No conversations yet
              </p>
            ) : (
              conversations.map((conversation) => (
                <button
                  key={conversation.conversationId}
                  onClick={() =>
                    onSelectConversation(conversation.conversationId)
                  }
                  title={conversation.title}
                  className={`
                    w-full flex items-center gap-3 p-3 rounded-lg
                    text-sm text-left transition
                    ${
                      activeConversationId === conversation.conversationId
                        ? "bg-violet-600/15 text-violet-300"
                        : "text-gray-400 hover:text-white hover:bg-white/5"
                    }
                  `}
                >
                  <MessageSquare size={17} className="shrink-0" />

                  <span className="truncate">
                    {conversation.title}
                  </span>
                </button>
              ))
            )}
          </div>
        </div>

        {/* User Profile */}
        <div className="mt-auto shrink-0">
          <div className="border-t border-white/10 pt-5">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-purple-900 flex items-center justify-center">
                <User size={19} />
              </div>

              <div className="min-w-0">
                <p className="text-sm font-medium truncate">
                  {user?.name || "Cognify User"}
                </p>

                <p className="text-xs text-gray-500 truncate">
                  {user?.email || "Your Account"}
                </p>
              </div>
            </div>

            <button
              onClick={onLogout}
              className="w-full flex items-center gap-3 p-3 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/5 transition text-sm"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
