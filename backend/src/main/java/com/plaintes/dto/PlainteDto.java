package com.plaintes.dto;

import com.plaintes.model.Plainte;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

public class PlainteDto {
    private Long id;
    private String titre;
    private String description;
    private String localisation;
    private String statut;
    private String priorite;
    private CategorieDto categorie;
    private UserDto citoyen;
    private UserDto responsable;
    private LocalDateTime dateSoumission;
    private LocalDateTime dateMiseAJour;
    private List<ActionDto> actions;

    public static PlainteDto fromEntity(Plainte p, boolean withActions) {
        PlainteDto dto = new PlainteDto();
        dto.id = p.getId();
        dto.titre = p.getTitre();
        dto.description = p.getDescription();
        dto.localisation = p.getLocalisation();
        dto.statut = p.getStatut().name();
        dto.priorite = p.getPriorite().name();
        dto.categorie = p.getCategorie() != null ? CategorieDto.fromEntity(p.getCategorie()) : null;
        dto.citoyen = UserDto.fromEntity(p.getCitoyen());
        dto.responsable = p.getResponsable() != null ? UserDto.fromEntity(p.getResponsable()) : null;
        dto.dateSoumission = p.getDateSoumission();
        dto.dateMiseAJour = p.getDateMiseAJour();
        if (withActions) {
            dto.actions = p.getActions().stream().map(ActionDto::fromEntity).collect(Collectors.toList());
        }
        return dto;
    }

    public Long getId() { return id; }
    public String getTitre() { return titre; }
    public String getDescription() { return description; }
    public String getLocalisation() { return localisation; }
    public String getStatut() { return statut; }
    public String getPriorite() { return priorite; }
    public CategorieDto getCategorie() { return categorie; }
    public UserDto getCitoyen() { return citoyen; }
    public UserDto getResponsable() { return responsable; }
    public LocalDateTime getDateSoumission() { return dateSoumission; }
    public LocalDateTime getDateMiseAJour() { return dateMiseAJour; }
    public List<ActionDto> getActions() { return actions; }

    public void setId(Long id) { this.id = id; }
    public void setTitre(String titre) { this.titre = titre; }
    public void setDescription(String description) { this.description = description; }
    public void setLocalisation(String localisation) { this.localisation = localisation; }
    public void setStatut(String statut) { this.statut = statut; }
    public void setPriorite(String priorite) { this.priorite = priorite; }
    public void setCategorie(CategorieDto categorie) { this.categorie = categorie; }
    public void setCitoyen(UserDto citoyen) { this.citoyen = citoyen; }
    public void setResponsable(UserDto responsable) { this.responsable = responsable; }
    public void setDateSoumission(LocalDateTime dateSoumission) { this.dateSoumission = dateSoumission; }
    public void setDateMiseAJour(LocalDateTime dateMiseAJour) { this.dateMiseAJour = dateMiseAJour; }
    public void setActions(List<ActionDto> actions) { this.actions = actions; }
}
