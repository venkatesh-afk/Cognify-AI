package com.cognify_ai.controller.dto;

import jakarta.validation.constraints.NotBlank;

public record DeveloperProfileRequest(
        @NotBlank (message = "Description cannot be blank")
        String description
) {
}