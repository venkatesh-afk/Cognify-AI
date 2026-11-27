
package com.cognify_ai.controller;

import java.util.List;

import org.springframework.ai.chat.memory.ChatMemory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import com.cognify_ai.controller.dto.CreateConversationRequest;
import com.cognify_ai.controller.dto.ConversationResponse;
import com.cognify_ai.controller.dto.ChatMessageResponse;
import com.cognify_ai.entity.Conversation;
import com.cognify_ai.service.ConversationService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/conversations")
public class ConversationController {

    private final ConversationService conversationService;
    private final ChatMemory chatMemory;

    public ConversationController(
            ConversationService conversationService,
            ChatMemory chatMemory) {
        this.conversationService = conversationService;
        this.chatMemory = chatMemory;
    }

    // Create a new conversation
    @PostMapping
    public ResponseEntity<ConversationResponse> createConversation(
            @AuthenticationPrincipal Jwt jwt,
            @Valid @RequestBody CreateConversationRequest request) {

        Long userId = ((Number) jwt.getClaim("userId")).longValue();

        Conversation conversation = conversationService.createConversation(
                userId,
                request.title()
        );

        ConversationResponse response = new ConversationResponse(
                conversation.getConversationId(),
                conversation.getTitle(),
                conversation.getCreatedAt(),
                conversation.getUpdatedAt()
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // Get all conversations belonging to the logged-in user
    @GetMapping
    public ResponseEntity<List<ConversationResponse>> getUserConversations(
            @AuthenticationPrincipal Jwt jwt) {

        Long userId = ((Number) jwt.getClaim("userId")).longValue();

        List<ConversationResponse> conversations = conversationService
                .getUserConversations(userId)
                .stream()
                .map(conversation -> new ConversationResponse(
                        conversation.getConversationId(),
                        conversation.getTitle(),
                        conversation.getCreatedAt(),
                        conversation.getUpdatedAt()
                ))
                .toList();

        return ResponseEntity.ok(conversations);
    }

    // Get messages from a specific conversation
    @GetMapping("/{conversationId}/messages")
    public ResponseEntity<List<ChatMessageResponse>> getConversationMessages(
            @AuthenticationPrincipal Jwt jwt,
            @PathVariable String conversationId) {

        Long userId = ((Number) jwt.getClaim("userId")).longValue();

        // Verify conversation ownership
        conversationService.getOwnedConversation(conversationId, userId);

        // Retrieve messages from chat memory
        List<ChatMessageResponse> messages = chatMemory.get(conversationId)
                .stream()
                .map(message -> new ChatMessageResponse(
                        message.getMessageType().name(),
                        message.getText()
                ))
                .toList();

        return ResponseEntity.ok(messages);
    }
}
