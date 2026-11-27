package com.cognify_ai.controller;

import java.io.IOException;
import java.util.List;

import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.cognify_ai.service.DocumentSearchService;
import com.cognify_ai.service.DocumentService;
import com.cognify_ai.service.PdfService;
import com.cognify_ai.service.UploadedDocumentService;

@RestController
@RequestMapping("/api/documents")
public class DocumentController {
    private final DocumentService documentService;
    private final DocumentSearchService documentSearchService;
    private final PdfService pdfService;
    private final UploadedDocumentService uploadedDocumentService;

    public DocumentController(
            DocumentService documentService,
            DocumentSearchService documentSearchService,
            PdfService pdfService,
            UploadedDocumentService uploadedDocumentService) {

        this.documentService = documentService;
        this.documentSearchService = documentSearchService;
        this.pdfService = pdfService;
        this.uploadedDocumentService = uploadedDocumentService;
    }

    @PostMapping
    public ResponseEntity<String> saveDocument(@RequestBody DocumentRequest request) {
        documentService.saveDocument(request.content());

        return ResponseEntity.ok("Document Saved Successfully");
    }

    public record DocumentRequest(String content) {

    }

    @GetMapping("/search")
    public ResponseEntity<List<DocumentSearchService.DocumentSearchResult>> searchDocuments(
            @RequestParam String query) {
        List<DocumentSearchService.DocumentSearchResult> results = documentSearchService.searchDocuments(query);

        return ResponseEntity.ok(results);
    }

    @PostMapping(value = "/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<String> uploadDocument(
            @RequestParam("file") MultipartFile file) throws IOException {

        if (file.isEmpty()) {
            return ResponseEntity.badRequest()
                    .body("Please select a file to upload.");
        }

        // Step 1: Extract text from PDF
        String extractedText = pdfService.extractText(file);

        if (extractedText.isBlank()) {
            return ResponseEntity.badRequest()
                    .body("No readable text found in the PDF.");
        }

        // Step 2: Save PDF metadata
        Long documentId = uploadedDocumentService.saveDocumentMetadata(
                file.getOriginalFilename(),
                file.getContentType());

        // Step 3: Split text, generate embeddings and save chunks
        documentService.saveDocumentChunks(documentId, extractedText);

        return ResponseEntity.ok(
                "PDF uploaded and processed successfully. Document ID: " + documentId);
    }
}
