package com.cognify_ai.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.cognify_ai.service.EmbeddingService;

@RestController 
@RequestMapping ("/api/embeddings")
public class EmbeddingController {
    private final EmbeddingService embeddingService;

    public EmbeddingController(EmbeddingService embeddingService) {
        this.embeddingService = embeddingService;
    }

    @GetMapping("/generate")
    public float[] generateEmbedding(@RequestParam String text) {
        return embeddingService.generateEmbedding(text);
    }
}
