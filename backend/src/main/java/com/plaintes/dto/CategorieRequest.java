package com.plaintes.dto;

import jakarta.validation.constraints.NotBlank;

public class CategorieRequest {
    @NotBlank
    private String nom;
    private String description;
    @NotBlank
    private String type;

    public String getNom() { return nom; }
    public void setNom(String nom) { this.nom = nom; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
}
