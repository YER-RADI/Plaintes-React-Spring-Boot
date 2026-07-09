package com.plaintes.dto;

import jakarta.validation.constraints.NotBlank;

public class ActionRequest {
    @NotBlank
    private String description;

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
}
