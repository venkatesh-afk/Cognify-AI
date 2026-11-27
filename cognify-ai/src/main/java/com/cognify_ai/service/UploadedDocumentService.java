package com.cognify_ai.service;

import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

@Service
public class UploadedDocumentService {

    private final JdbcTemplate postgresJdbcTemplate;

    public UploadedDocumentService(
            @Qualifier("postgresJdbcTemplate") JdbcTemplate postgresJdbcTemplate) {
        this.postgresJdbcTemplate = postgresJdbcTemplate;
    }

    public Long saveDocumentMetadata(String filename, String fileType) {

        String sql = """
                INSERT INTO uploaded_documents (filename, file_type)
                VALUES (?, ?)
                RETURNING id
                """;

        return postgresJdbcTemplate.queryForObject(
                sql,
                Long.class,
                filename,
                fileType
        );
    }
}