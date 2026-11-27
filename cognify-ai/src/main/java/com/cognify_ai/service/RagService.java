
package com.cognify_ai.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.client.advisor.MessageChatMemoryAdvisor;
import org.springframework.ai.chat.memory.ChatMemory;
import org.springframework.ai.chat.messages.Message;
import org.springframework.ai.chat.model.ChatModel;
import org.springframework.stereotype.Service;

@Service
public class RagService {

    private final ChatClient chatClient;
    private final ChatClient queryRewriteClient;
    private final DocumentSearchService documentSearchService;
    private final ChatMemory chatMemory;

    private static final int MAX_HISTORY_MESSAGES_FOR_REWRITE = 6;

    public RagService(
            ChatClient.Builder chatClientBuilder,
            ChatModel chatModel,
            DocumentSearchService documentSearchService,
            ChatMemory chatMemory) {

        this.chatMemory = chatMemory;
        this.documentSearchService = documentSearchService;

        // Independent client for query rewriting
        this.queryRewriteClient = ChatClient.builder(chatModel).build();

        // Main client with conversation memory
        this.chatClient = chatClientBuilder
                .defaultAdvisors(
                        MessageChatMemoryAdvisor.builder(chatMemory).build())
                .build();
    }

    public String askQuestion(String question, String conversationId) {

        // 1. Retrieve previous conversation messages
        List<Message> history = chatMemory.get(conversationId);

        // 2. Rewrite follow-up questions for document searching
        String searchQuery = question;

        if (!history.isEmpty()) {

            String conversationHistory = history.stream()
                    .skip(Math.max(
                            0,
                            history.size() - MAX_HISTORY_MESSAGES_FOR_REWRITE))
                    .map(message -> message.getMessageType()
                            + ": " + message.getText())
                    .collect(Collectors.joining("\n"));

            searchQuery = queryRewriteClient.prompt()
                    .system("""
                            You rewrite follow-up questions into standalone
                            questions using the conversation history.

                            Rules:
                            1. Understand references such as it, they, this,
                               and that using the conversation history.
                            2. Preserve the original meaning.
                            3. Return only the rewritten question.
                            4. Do not answer the question.
                            """)
                    .user("""
                            Conversation History:
                            %s

                            Follow-up Question:
                            %s
                            """.formatted(conversationHistory, question))
                    .call()
                    .content();
        }

        // 3. Search relevant documents
        List<DocumentSearchService.DocumentSearchResult> documents =
                documentSearchService.searchDocuments(searchQuery);

        // 4. Prepare RAG context
        String context;

        if (documents.isEmpty()) {

            context = """
                    No relevant information was found in the knowledge base.
                    """;

        } else {

            context = documents.stream()
                    .map(DocumentSearchService.DocumentSearchResult::content)
                    .collect(Collectors.joining("\n"));
        }

        // 5. Build system instructions with RAG context
        String systemPrompt = """
                You are Cognify AI, an AI knowledge assistant.

                Answer the user's question using only the information
                provided in the knowledge base context below.

                If the context does not contain enough information
                to answer the question, respond with:

                I don't have enough information to answer that question.

                Do not invent facts.
                Do not use outside knowledge.

                Knowledge Base Context:
                %s
                """.formatted(context);

        // 6. Generate response and save original conversation messages
        return chatClient.prompt()
                .system(systemPrompt)
                .user(question)
                .advisors(a -> a.param(
                        ChatMemory.CONVERSATION_ID,
                        conversationId))
                .call()
                .content();
    }
}
