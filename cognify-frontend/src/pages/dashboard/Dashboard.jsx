
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, Sparkles, Bot, User } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { useAuth } from "../../context/AuthContext";

import {
  createConversation,
  getConversations,
  getConversationMessages,
  askQuestion,
} from "../../services/conversationService";

import Sidebar from "./components/Sidebar";
import WelcomeSection from "./components/WelcomeSection";
import ChatInput from "./components/ChatInput";
import SuggestedPrompts from "./components/SuggestedPrompts";
import FeatureCards from "./components/FeatureCards";

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [message, setMessage] = useState("");

  // Conversation states
  const [conversations, setConversations] = useState([]);
  const [activeConversationId, setActiveConversationId] = useState(null);
  const [messages, setMessages] = useState([]);

  // Loading states
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const [error, setError] = useState("");

  // Load conversations when Dashboard opens
  useEffect(() => {
    const loadConversations = async () => {
      try {
        const data = await getConversations();
        setConversations(data);
      } catch (error) {
        console.error("Failed to load conversations:", error);
      }
    };

    loadConversations();
  }, []);

  // Logout
  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Refresh conversation history
  const refreshConversations = async () => {
    try {
      const data = await getConversations();
      setConversations(data);
    } catch (error) {
      console.error("Failed to refresh conversations:", error);
    }
  };

  // Start a new chat
  const handleNewChat = () => {
    setActiveConversationId(null);
    setMessages([]);
    setMessage("");
    setError("");
    setIsSidebarOpen(false);
  };

  // Select an existing conversation
  const handleSelectConversation = async (conversationId) => {
    if (isLoading) return;

    setActiveConversationId(conversationId);
    setMessages([]);
    setMessage("");
    setError("");
    setIsLoadingMessages(true);
    setIsSidebarOpen(false);

    try {
      const data = await getConversationMessages(conversationId);
      setMessages(data);
    } catch (error) {
      console.error("Failed to load messages:", error);
      setError("Unable to load this conversation.");
    } finally {
      setIsLoadingMessages(false);
    }
  };

  // Send a message to Cognify AI
  const handleSendMessage = async (userMessage) => {
    if (!userMessage.trim() || isLoading) return;

    setIsLoading(true);
    setError("");
    setMessage("");

    let conversationId = activeConversationId;

    // Add user message immediately to the UI
    setMessages((previousMessages) => [
      ...previousMessages,
      {
        role: "USER",
        content: userMessage,
      },
    ]);

    try {
      // Create a conversation if this is a new chat
      if (!conversationId) {
        const conversation = await createConversation(
          userMessage.substring(0, 40)
        );

        conversationId = conversation.conversationId;

        setActiveConversationId(conversationId);

        await refreshConversations();
      }

      // Ask Cognify AI
      const response = await askQuestion(
        userMessage,
        conversationId
      );

      // Add AI response to the UI
      setMessages((previousMessages) => [
        ...previousMessages,
        {
          role: "ASSISTANT",
          content: response,
        },
      ]);
    } catch (error) {
      console.error("Failed to send message:", error);

      setError(
        "Something went wrong while contacting Cognify AI. Please try again."
      );

      // Remove the optimistic user message if the request fails
      setMessages((previousMessages) =>
        previousMessages.filter(
          (item, index) =>
            !(index === previousMessages.length - 1 &&
              item.role === "USER" &&
              item.content === userMessage)
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#08070B] text-white flex">

      {/* Sidebar */}
      <Sidebar
        user={user}
        onLogout={handleLogout}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        conversations={conversations}
        activeConversationId={activeConversationId}
        onNewChat={handleNewChat}
        onSelectConversation={handleSelectConversation}
      />

      {/* Main Workspace */}
      <main className="flex-1 min-w-0 relative overflow-hidden flex flex-col">

        {/* Mobile Top Bar */}
        <header className="md:hidden flex items-center justify-between p-4 border-b border-white/5 bg-[#0B0A0F">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 rounded-lg hover:bg-white/5 transition"
          >
            <Menu size={22} />
          </button>

          <div className="flex items-center gap-2">
            <Sparkles size={20} className="text-violet-400" />

            <h1 className="text-xl font-bold">
              Cognify<span className="text-violet-400">.</span>
            </h1>
          </div>

          <div className="w-10" />
        </header>

        {/* Background Glow */}
        <div className="absolute top-[-250px] left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-purple-700/15 blur-[140px] rounded-full pointer-events-none" />

        {/* Workspace Content */}
        <div className="relative z-10 flex-1 min-h-0 flex flex-col items-center px-4 py-8 sm:px-6 lg:px-12 lg:py-12">

          {/* Welcome Screen */}
          {!activeConversationId && (
            <>
              <WelcomeSection />

              <ChatInput
                message={message}
                setMessage={setMessage}
                onSend={handleSendMessage}
                isLoading={isLoading}
              />

              <SuggestedPrompts
                onSelectPrompt={setMessage}
              />

              <FeatureCards />
            </>
          )}

          {/* Conversation Screen */}
          {activeConversationId && (
            <>
              <div className="w-full max-w-3xl flex-1 min-h-0 overflow-y-auto space-y-6 pb-6">

                {isLoadingMessages && (
                  <p className="text-center text-gray-400 text-sm">
                    Loading conversation...
                  </p>
                )}

                {/* Chat Messages */}
                {messages.map((chatMessage, index) => (
                  <div
                    key={index}
                    className={`flex gap-3 ${
                      chatMessage.role === "USER"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    {/* AI Avatar */}
                    {chatMessage.role === "ASSISTANT" && (
                      <div className="w-9 h-9 shrink-0 rounded-xl bg-gradient-to-br from-violet-500 to-purple-800 flex items-center justify-center">
                        <Bot size={19} />
                      </div>
                    )}

                    {/* Message Bubble */}
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm break-words ${
                        chatMessage.role === "USER"
                          ? "bg-violet-600/20 border border-violet-500/20 text-white whitespace-pre-wrap leading-relaxed"
                          : "bg-[#17121F] border border-white/5 text-gray-200"
                      }`}
                    >
                      {/* User Messages: Plain Text */}
                      {chatMessage.role === "USER" ? (
                        chatMessage.content
                      ) : (
                        /* AI Messages: Markdown Rendering */
                        <ReactMarkdown
                          remarkPlugins={[remarkGfm]}
                          components={{
                            p: ({ children }) => (
                              <p className="mb-3 last:mb-0 leading-7">
                                {children}
                              </p>
                            ),

                            strong: ({ children }) => (
                              <strong className="font-semibold text-white">
                                {children}
                              </strong>
                            ),

                            em: ({ children }) => (
                              <em className="italic text-gray-300">
                                {children}
                              </em>
                            ),

                            ul: ({ children }) => (
                              <ul className="list-disc pl-6 mb-3 space-y-1">
                                {children}
                              </ul>
                            ),

                            ol: ({ children }) => (
                              <ol className="list-decimal pl-6 mb-3 space-y-1">
                                {children}
                              </ol>
                            ),

                            li: ({ children }) => (
                              <li className="leading-7 pl-1">
                                {children}
                              </li>
                            ),

                            h1: ({ children }) => (
                              <h1 className="text-xl font-bold text-white mb-3">
                                {children}
                              </h1>
                            ),

                            h2: ({ children }) => (
                              <h2 className="text-lg font-semibold text-white mb-2">
                                {children}
                              </h2>
                            ),

                            h3: ({ children }) => (
                              <h3 className="text-base font-semibold text-white mb-2">
                                {children}
                              </h3>
                            ),

                            blockquote: ({ children }) => (
                              <blockquote className="border-l-2 border-violet-500 pl-3 italic text-gray-400 my-3">
                                {children}
                              </blockquote>
                            ),

                            code: ({ children, className }) => (
                              <code
                                className={`${className || ""} bg-white/10 rounded px-1.5 py-0.5 text-violet-300 font-mono text-xs`}
                              >
                                {children}
                              </code>
                            ),

                            pre: ({ children }) => (
                              <pre className="overflow-x-auto bg-black/30 border border-white/10 rounded-lg p-3 my-3">
                                {children}
                              </pre>
                            ),

                            hr: () => (
                              <hr className="border-white/10 my-4" />
                            ),

                            table: ({ children }) => (
                              <div className="overflow-x-auto my-3">
                                <table className="w-full border-collapse text-left text-sm">
                                  {children}
                                </table>
                              </div>
                            ),

                            th: ({ children }) => (
                              <th className="border border-white/10 bg-white/5 px-3 py-2 font-semibold text-white">
                                {children}
                              </th>
                            ),

                            td: ({ children }) => (
                              <td className="border border-white/10 px-3 py-2">
                                {children}
                              </td>
                            ),

                            a: ({ children, href }) => (
                              <a
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-violet-400 underline underline-offset-2 hover:text-violet-300"
                              >
                                {children}
                              </a>
                            ),
                          }}
                        >
                          {chatMessage.content}
                        </ReactMarkdown>
                      )}
                    </div>

                    {/* User Avatar */}
                    {chatMessage.role === "USER" && (
                      <div className="w-9 h-9 shrink-0 rounded-xl bg-white/10 flex items-center justify-center">
                        <User size={19} />
                      </div>
                    )}
                  </div>
                ))}

                {/* AI Loading Indicator */}
                {isLoading && (
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-purple-800 flex items-center justify-center">
                      <Bot size={19} />
                    </div>

                    <div className="bg-[#17121F] border border-white/5 rounded-2xl px-4 py-3 text-sm text-gray-400">
                      Cognify is thinking...
                    </div>
                  </div>
                )}

                {/* Error Message */}
                {error && (
                  <p className="text-red-400 text-sm text-center">
                    {error}
                  </p>
                )}
              </div>

              {/* Chat Input */}
              <ChatInput
                message={message}
                setMessage={setMessage}
                onSend={handleSendMessage}
                isLoading={isLoading || isLoadingMessages}
              />
            </>
          )}

        </div>
      </main>
    </div>
  );
}

export default Dashboard;
