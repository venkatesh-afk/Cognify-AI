
package com.cognify_ai.controller.dto;

import java.time.LocalDateTime;

public record ConversationResponse(
        String conversationId,
        String title,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {}
