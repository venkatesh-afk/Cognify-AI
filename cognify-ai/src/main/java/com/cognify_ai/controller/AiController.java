
package com.cognify_ai.controller;

import java.util.Map;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.client.advisor.MessageChatMemoryAdvisor;
import org.springframework.ai.chat.memory.ChatMemory;
import org.springframework.ai.chat.prompt.PromptTemplate;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.cognify_ai.controller.dto.DeveloperProfile;
import com.cognify_ai.controller.dto.DeveloperProfileRequest;
import com.cognify_ai.service.ConversationService;
import com.cognify_ai.service.RagService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/ai")
public class AiController {

    private final ChatClient chatClient;
    private final RagService ragService;
    private final ConversationService conversationService;

    public AiController(
            ChatClient.Builder chatClientBuilder,
            ChatMemory chatMemory,
            RagService ragService,
            ConversationService conversationService) {

        this.ragService = ragService;
        this.conversationService = conversationService;

        this.chatClient = chatClientBuilder
                .defaultAdvisors(
                        MessageChatMemoryAdvisor.builder(chatMemory).build())
                .build();
    }

    @GetMapping("/chat")
    public String chat(
            @AuthenticationPrincipal Jwt jwt,
            @RequestParam String message,
            @RequestParam String conversationId) {

        Long userId = ((Number) jwt.getClaim("userId")).longValue();

        conversationService.getOwnedConversation(conversationId, userId);

        return chatClient.prompt()
                .system("""
                        You are Cognify AI, an AI assistant
                        that explains technical concepts clearly.
                        Use practical examples when possible.
                        Keep answers concise and accurate.
                        """)
                .user(message)
                .advisors(a -> a.param(
                        ChatMemory.CONVERSATION_ID,
                        conversationId))
                .call()
                .content();
    }

    @GetMapping("/explain")
    public String explainTopic(@RequestParam String topic) {

        PromptTemplate template = new PromptTemplate(
                """
                        Explain {topic} in simple language.
                        Give a practical real-life example.
                        Keep the explanation beginner-friendly.
                        """);

        String prompt = template.render(
                Map.of("topic", topic));

        return chatClient.prompt()
                .user(prompt)
                .call()
                .content();
    }

    @PostMapping("/developer-profile")
    public DeveloperProfile generateDeveloperProfile(
            @Valid @RequestBody DeveloperProfileRequest request) {

        return chatClient.prompt()
                .system(
                        """
                                You are Cognify AI, a technical learning assistant
                                specializing in Java, Spring Boot, Spring AI, and AI engineering.

                                Follow these rules:
                                1. Explain technical concepts in clear, simple language.
                                2. Use practical examples whenever possible.
                                3. When providing Java code, explain the important parts.
                                4. Do not assume the learner is an expert in AI.
                                5. If a question is ambiguous, ask for clarification.
                                6. Do not invent facts or claim that code was tested
                                   when it was not.
                                """)
                .user(request.description())
                .call()
                .entity(DeveloperProfile.class);
    }

    @GetMapping("/ask")
    public String askQuestion(
            @AuthenticationPrincipal Jwt jwt,
            @RequestParam String question,
            @RequestParam String conversationId) {

        Long userId = ((Number) jwt.getClaim("userId")).longValue();

        conversationService.getOwnedConversation(conversationId, userId);

        return ragService.askQuestion(question, conversationId);
    }
}
