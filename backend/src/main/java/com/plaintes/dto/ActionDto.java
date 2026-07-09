package com.plaintes.dto;

import com.plaintes.model.Action;

import java.time.LocalDateTime;

public class ActionDto {
    private Long id;
    private String description;
    private LocalDateTime date;
    private String auteurUsername;
    private String auteurFullName;

    public static ActionDto fromEntity(Action a) {
        ActionDto dto = new ActionDto();
        dto.id = a.getId();
        dto.description = a.getDescription();
        dto.date = a.getDate();
        dto.auteurUsername = a.getAuteur().getUsername();
        dto.auteurFullName = a.getAuteur().getFullName();
        return dto;
    }

    public Long getId() { return id; }
    public String getDescription() { return description; }
    public LocalDateTime getDate() { return date; }
    public String getAuteurUsername() { return auteurUsername; }
    public String getAuteurFullName() { return auteurFullName; }
    public void setId(Long id) { this.id = id; }
    public void setDescription(String description) { this.description = description; }
    public void setDate(LocalDateTime date) { this.date = date; }
    public void setAuteurUsername(String auteurUsername) { this.auteurUsername = auteurUsername; }
    public void setAuteurFullName(String auteurFullName) { this.auteurFullName = auteurFullName; }
}
