package com.plaintes.dto;

import com.plaintes.model.Categorie;

public class CategorieDto {
    private Long id;
    private String nom;
    private String description;
    private String type;
    private Long nbPlaintes;

    public static CategorieDto fromEntity(Categorie c) {
        CategorieDto dto = new CategorieDto();
        dto.id = c.getId();
        dto.nom = c.getNom();
        dto.description = c.getDescription();
        dto.type = c.getType() != null ? c.getType().name() : null;
        return dto;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getNom() { return nom; }
    public void setNom(String nom) { this.nom = nom; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    public Long getNbPlaintes() { return nbPlaintes; }
    public void setNbPlaintes(Long nbPlaintes) { this.nbPlaintes = nbPlaintes; }
}
