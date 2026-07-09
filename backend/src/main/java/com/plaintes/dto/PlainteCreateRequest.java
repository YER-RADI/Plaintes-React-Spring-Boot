package com.plaintes.dto;

import jakarta.validation.constraints.NotBlank;

public class PlainteCreateRequest {
    @NotBlank
    private String titre;
    private Long categorieId;
    @NotBlank
    private String description;
    private String localisation;

    public String getTitre() { return titre; }
    public void setTitre(String titre) { this.titre = titre; }
    public Long getCategorieId() { return categorieId; }
    public void setCategorieId(Long categorieId) { this.categorieId = categorieId; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getLocalisation() { return localisation; }
    public void setLocalisation(String localisation) { this.localisation = localisation; }
}
