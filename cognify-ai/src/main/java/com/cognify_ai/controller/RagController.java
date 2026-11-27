package com.cognify_ai.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.cognify_ai.service.RagService;


@RestController 
@RequestMapping("/api/rag")
public class RagController {
    
    private final RagService ragService;

    public RagController(RagService ragService) {
        this.ragService = ragService;
    }

    @PostMapping("/ask")
    public ResponseEntity<String> askQuestion(@RequestBody RagRequest request) {

        System.out.println("Conversation ID: " + request.conversationId());

        String answer = ragService.askQuestion(request.question(), request.conversationId());
        return ResponseEntity.ok(answer);
    }

    public record RagRequest(String question, String conversationId) {
    }
}
