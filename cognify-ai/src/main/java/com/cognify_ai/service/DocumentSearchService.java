package com.cognify_ai.service;

import java.util.Arrays;
import java.util.List;

import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

@Service
public class DocumentSearchService {

    private final JdbcTemplate postgresJdbcTemplate;
    private final EmbeddingService embeddingService;

    public DocumentSearchService(
            @Qualifier("postgresJdbcTemplate") JdbcTemplate postgresJdbcTemplate,
            EmbeddingService embeddingService) {

        this.postgresJdbcTemplate = postgresJdbcTemplate;
        this.embeddingService = embeddingService;
    }

    public List<DocumentSearchResult> searchDocuments(String query) {

        float[] embedding = embeddingService.generateEmbedding(query);

        String vector = Arrays.toString(embedding);

        String sql = """
                WITH query_embedding AS (
                    SELECT ?::vector AS embedding
                )
                SELECT
                    d.id,
                    d.content,
                    d.embedding <=> q.embedding AS distance
                FROM documents d
                CROSS JOIN query_embedding q
                ORDER BY distance ASC
                LIMIT 5
                """;

        return postgresJdbcTemplate.query(
                sql,
                (rs, rowNum) -> new DocumentSearchResult(
                        rs.getLong("id"),
                        rs.getString("content"),
                        rs.getDouble("distance")),
                vector);
    }

    public record DocumentSearchResult(
            Long id,
            String content,
            double distance) {
    }
}