
import api from "./api";

// Create a new conversation
export const createConversation = async (title) => {
  const response = await api.post("/api/conversations", {
    title,
  });

  return response.data;
};

// Get all conversations of the logged-in user
export const getConversations = async () => {
  const response = await api.get("/api/conversations");

  return response.data;
};

// Get messages from a specific conversation
export const getConversationMessages = async (conversationId) => {
  const response = await api.get(
    `/api/conversations/${conversationId}/messages`
  );

  return response.data;
};

// Send a question to Cognify AI
export const askQuestion = async (question, conversationId) => {
  const response = await api.get("/api/ai/ask", {
    params: {
      question,
      conversationId,
    },
  });

  return response.data;
};
