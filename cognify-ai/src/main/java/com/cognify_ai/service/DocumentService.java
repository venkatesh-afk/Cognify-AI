
package com.cognify_ai.service;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

@Service
public class DocumentService {

    private final JdbcTemplate postgresJdbcTemplate;
    private final EmbeddingService embeddingService;

    private static final int CHUNK_SIZE = 1000;
    private static final int CHUNK_OVERLAP = 150;

    public DocumentService(
            @Qualifier("postgresJdbcTemplate") JdbcTemplate postgresJdbcTemplate,
            EmbeddingService embeddingService) {

        this.postgresJdbcTemplate = postgresJdbcTemplate;
        this.embeddingService = embeddingService;
    }

    // Existing method for saving individual text documents
    public void saveDocument(String content) {

        float[] embedding = embeddingService.generateEmbedding(content);

        String vector = Arrays.toString(embedding);

        String sql = """
                INSERT INTO documents (content, embedding)
                VALUES (?, ?::vector)
                """;

        postgresJdbcTemplate.update(sql, content, vector);
    }

    // New method for saving PDF text in chunks
    public void saveDocumentChunks(Long documentId, String content) {

        List<String> chunks = chunkText(content);

        String sql = """
                INSERT INTO documents (content, embedding, document_id)
                VALUES (?, ?::vector, ?)
                """;

        for (String chunk : chunks) {

            float[] embedding = embeddingService.generateEmbedding(chunk);

            String vector = Arrays.toString(embedding);

            postgresJdbcTemplate.update(
                    sql,
                    chunk,
                    vector,
                    documentId
            );
        }
    }

    // Splits extracted text into smaller overlapping chunks
    private List<String> chunkText(String text) {

        List<String> chunks = new ArrayList<>();

        int start = 0;

        while (start < text.length()) {

            int end = Math.min(start + CHUNK_SIZE, text.length());

            // Avoid splitting words whenever possible
            if (end < text.length()) {

                int lastSpace = text.lastIndexOf(' ', end);

                if (lastSpace > start + CHUNK_SIZE / 2) {
                    end = lastSpace;
                }
            }

            String chunk = text.substring(start, end).trim();

            if (!chunk.isEmpty()) {
                chunks.add(chunk);
            }

            if (end == text.length()) {
                break;
            }

            start = Math.max(start + 1, end - CHUNK_OVERLAP);
        }

        return chunks;
    }
}
