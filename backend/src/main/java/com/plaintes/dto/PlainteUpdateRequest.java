package com.plaintes.dto;

public class PlainteUpdateRequest {
    private String titre;
    private Long categorieId;
    private String description;
    private String localisation;
    private String statut;
    private String priorite;
    private Long responsableId;

    public String getTitre() { return titre; }
    public void setTitre(String titre) { this.titre = titre; }
    public Long getCategorieId() { return categorieId; }
    public void setCategorieId(Long categorieId) { this.categorieId = categorieId; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getLocalisation() { return localisation; }
    public void setLocalisation(String localisation) { this.localisation = localisation; }
    public String getStatut() { return statut; }
    public void setStatut(String statut) { this.statut = statut; }
    public String getPriorite() { return priorite; }
    public void setPriorite(String priorite) { this.priorite = priorite; }
    public Long getResponsableId() { return responsableId; }
    public void setResponsableId(Long responsableId) { this.responsableId = responsableId; }
}
